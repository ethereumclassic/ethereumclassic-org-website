import { type Material, Vector2, Vector3 } from "three";

type Vec3 = [number, number, number];

export type PartShape =
  | { ball: Vec3; r: number }
  | { box: [Vec3, Vec3] }
  | { rod: [Vec3, Vec3]; r: number };

export type PartRegion = {
  name: string;
  span: [number, number];
};

/** RGBA channels in the model's _HIGHLIGHT attribute. */
export const PARTS = 4;
export const EDGE = 0.12;

export function readParts(extras: unknown): PartRegion[] | null {
  const parts = (extras as { parts?: PartRegion[] } | null)?.parts;
  if (!Array.isArray(parts) || !parts.length || parts.length > PARTS) return null;
  if (
    parts.some(
      (p) => !Array.isArray(p.span) || p.span.length !== 2 || !p.span.every(Number.isFinite),
    )
  )
    return null;
  return parts;
}

export type Treatment = "whole" | "sweep";

export function treatmentOf(search: string): Treatment | null {
  const asked = new URLSearchParams(search).get("highlight");
  if (asked === null || asked === "1" || asked === "whole") return "whole";
  if (asked === "2" || asked === "sweep") return "sweep";
  return null;
}

export function highlightToken(search: string): string {
  const asked = new URLSearchParams(search).get("highlight-colour") ?? "";
  return /^[a-z][a-z0-9-]*$/.test(asked) ? `--${asked}` : "--statue-lit";
}

export type Band = [level: number, lo: number, hi: number];

const FULL: Band = [1, -1, 2];
const NONE: Band = [0, -1, 2];
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * In scroll slots from the top of the screen, timed with the camera, which leaves as the step's
 * top reaches the top (StoryScene).
 */
export const ARRIVE = [0, -0.3] as const;
export const LEAVE = [-0.6, -1] as const;

export function highlightBands(
  tops: number[],
  treatment: Treatment,
  reduced: boolean,
  active: number,
): Band[] {
  return tops.map((top, i) => {
    if (i === 0 || i > PARTS) return NONE;
    if (reduced || treatment === "whole") return i === active ? FULL : NONE;
    const arrive = clamp01((ARRIVE[0] - top) / (ARRIVE[0] - ARRIVE[1]));
    const leave = clamp01((LEAVE[0] - top) / (LEAVE[0] - LEAVE[1]));
    return [1, leave * (1 + EDGE), arrive * (1 + EDGE) - EDGE];
  });
}

const vertexPars = /* glsl */ `
attribute vec4 _highlight;
varying vec4 vHighlight;
varying float vHeight;
`;

const vertex = /* glsl */ `
vHighlight = _highlight;
vHeight = (modelMatrix * vec4(transformed, 1.0)).y;
`;

const fragmentPars = /* glsl */ `
uniform vec2 uPartSpan[${PARTS}];
uniform vec3 uPartBand[${PARTS}];
varying vec4 vHighlight;
varying float vHeight;

float partBand(vec3 band, float at) {
  return band.x * smoothstep(band.y - ${EDGE.toFixed(2)}, band.y, at) * (1.0 - smoothstep(band.z, band.z + ${EDGE.toFixed(2)}, at));
}

float partAmount() {
  float amount = 0.0;
  for (int i = 0; i < ${PARTS}; i++) {
    vec2 span = uPartSpan[i];
    float height = (vHeight - span.x) / max(0.001, span.y - span.x);
    amount = max(amount, vHighlight[i] * partBand(uPartBand[i], height));
  }
  return amount;
}
`;

const fragment = /* glsl */ `
gl_FragColor.b = partAmount();
// A grazing fill reveals the relief on the toes and the folds above them.
if (uPartBand[0].x > 0.0 && vHighlight.x < 0.5) {
  float side = max(0.0, dot(normal, normalize(vec3(-0.85, 0.35, 0.24))));
  gl_FragColor.r += uPartBand[0].x * side * 0.065;
}
float grip = max(uPartBand[1].x, uPartBand[2].x);
if (grip > 0.0 && gl_FragColor.b == 0.0) {
  gl_FragColor.r += grip * 0.055 * max(0.0, dot(normal, normalize(vec3(-0.95, 0.18, 0.1))));
}
`;

export type PartsHandle = {
  set(bands: Band[]): void;
};

/**
 * Blue carries each point's share of the second colour. It chains onto the material's existing
 * onBeforeCompile (story/logo.ts).
 */
export function partsMaterial(material: Material, parts: PartRegion[]): PartsHandle {
  const uniforms = {
    uPartSpan: {
      value: Array.from({ length: PARTS }, (_, i) => new Vector2(...(parts[i]?.span ?? [0, 1]))),
    },
    uPartBand: { value: Array.from({ length: PARTS }, () => new Vector3(0, -1, 2)) },
  };
  const before = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("void main() {", `${vertexPars}void main() {`)
      .replace("#include <project_vertex>", `#include <project_vertex>${vertex}`);
    shader.fragmentShader = shader.fragmentShader
      .replace("void main() {", `${fragmentPars}void main() {`)
      .replace("#include <dithering_fragment>", `#include <dithering_fragment>${fragment}`);
  };
  return {
    set(bands) {
      uniforms.uPartBand.value.forEach((v, i) => {
        v.set(...(bands[i + 1] ?? NONE));
      });
    },
  };
}
