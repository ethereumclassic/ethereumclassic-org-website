// Each chain link is a wire a few cells thick and the dither draws only its lit or shadowed side,
// so it reads as a C. Inside these regions the shading is squeezed into mostly ink tones.

import { type Material, Vector2, Vector4 } from "three";
import type { PartShape } from "./parts";

/**
 * Tones are lit 0 to 1. The dark page draws light as ink, the light page draws shadow as ink and
 * keeps only near black cells at an outline.
 */
export const KEEP = { dark: [0.62, 1], light: [0, 0.08] } as const;

export type SolidLook = { exposure: number; gamma: number; black: number; white: number };

export const SOLID_SHAPES = 8;

export function readSolid(extras: unknown): PartShape[] | null {
  const solid = (extras as { solid?: PartShape[] } | null)?.solid;
  if (!Array.isArray(solid) || !solid.length || solid.length > SOLID_SHAPES) return null;
  if (solid.some((s) => !("ball" in s) && !("rod" in s))) return null;
  return solid;
}

const vertexPars = /* glsl */ `
uniform vec2 uSolidSpin;
varying vec3 vSolidAt;
`;

const vertex = /* glsl */ `
vec3 solidWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
vSolidAt = vec3(
  solidWorld.x * uSolidSpin.x - solidWorld.z * uSolidSpin.y,
  solidWorld.y,
  solidWorld.x * uSolidSpin.y + solidWorld.z * uSolidSpin.x
);
`;

const fragmentPars = /* glsl */ `
uniform vec4 uSolidA[${SOLID_SHAPES}];
uniform vec4 uSolidB[${SOLID_SHAPES}];
uniform vec4 uSolidLook;
uniform vec2 uSolidKeep;
varying vec3 vSolidAt;

// A ball has its radius in a.w and b.w at 1, a rod runs from a to b with b.w at 2.
bool solidHolds(vec3 p) {
  for (int i = 0; i < ${SOLID_SHAPES}; i++) {
    vec4 a = uSolidA[i];
    vec4 b = uSolidB[i];
    if (b.w < 0.5) continue;
    vec3 near = a.xyz;
    if (b.w > 1.5) {
      vec3 along = b.xyz - a.xyz;
      near += along * clamp(dot(p - a.xyz, along) / dot(along, along), 0.0, 1.0);
    }
    if (distance(p, near) < a.w) return true;
  }
  return false;
}
`;

// Red is the tone the dither reads. The dither's look (exposure, gamma, black, white) is undone
// here after the squeeze, so it has to match the one in shader.ts.
const fragment = /* glsl */ `
if (solidHolds(vSolidAt)) {
  float solidLit = smoothstep(uSolidLook.z, uSolidLook.w, pow(clamp(gl_FragColor.r * uSolidLook.x, 0.0, 1.0), uSolidLook.y));
  float solidWant = clamp(mix(uSolidKeep.x, uSolidKeep.y, solidLit), 0.0, 1.0);
  float solidStep = 0.5 - sin(asin(1.0 - 2.0 * solidWant) / 3.0);
  gl_FragColor.r = pow(uSolidLook.z + solidStep * (uSolidLook.w - uSolidLook.z), 1.0 / uSolidLook.y) / uSolidLook.x;
}
`;

export type SolidHandle = {
  look(invert: boolean, look: SolidLook): void;
  turn(spin: number): void;
};

export function solidMaterial(material: Material, shapes: PartShape[]): SolidHandle {
  const a = Array.from({ length: SOLID_SHAPES }, () => new Vector4());
  const b = Array.from({ length: SOLID_SHAPES }, () => new Vector4());
  shapes.forEach((shape, n) => {
    if ("ball" in shape) {
      (a[n] as Vector4).set(...shape.ball, shape.r);
      (b[n] as Vector4).set(0, 0, 0, 1);
    } else if ("rod" in shape) {
      (a[n] as Vector4).set(...shape.rod[0], shape.r);
      (b[n] as Vector4).set(...shape.rod[1], 2);
    }
  });
  const uniforms = {
    uSolidSpin: { value: new Vector2(1, 0) },
    uSolidA: { value: a },
    uSolidB: { value: b },
    uSolidLook: { value: new Vector4(1, 1, 0, 1) },
    uSolidKeep: { value: new Vector2(KEEP.dark[0], KEEP.dark[1]) },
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
    look(invert, { exposure, gamma, black, white }) {
      uniforms.uSolidLook.value.set(exposure, gamma, black, white);
      const [low, high] = invert ? KEEP.light : KEEP.dark;
      uniforms.uSolidKeep.value.set(low, high);
    },
    turn(spin) {
      uniforms.uSolidSpin.value.set(Math.cos(spin), Math.sin(spin));
    },
  };
}
