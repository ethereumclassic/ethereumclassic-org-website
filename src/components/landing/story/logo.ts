import { type Material, Matrix4, Vector2, Vector3 } from "three";

type Vec3 = [number, number, number];

export type LogoMark = {
  at: Vec3;
  across: Vec3;
  up: Vec3;
  out: Vec3;
  reach: [number, number];
  pieces: number[][];
  facets?: number[][];
  carve?: LogoCarve;
};

export type LogoCarve = {
  cut: "sunk" | "raised";
  depth: number;
  bevel: number;
  floor: number;
  wear: number;
  ridge?: boolean;
};

export const LOGO_PIECES = 3;
export const LOGO_POINTS = 4;
export const LOGO_FACETS = 12;

const SHADOW_REACH = 4;

const vec3 = (v: unknown): v is Vec3 =>
  Array.isArray(v) && v.length === 3 && v.every((n) => typeof n === "number");

const carved = (c: unknown): c is LogoCarve => {
  const k = c as Partial<LogoCarve> | null;
  return (
    !!k &&
    (k.cut === "sunk" || k.cut === "raised") &&
    [k.depth, k.bevel, k.floor, k.wear].every((n) => typeof n === "number") &&
    (k.ridge === undefined || typeof k.ridge === "boolean")
  );
};

export function readLogo(extras: unknown): LogoMark | null {
  const m = (extras as { logo?: Partial<LogoMark> } | null)?.logo;
  if (!m || !vec3(m.at) || !vec3(m.across) || !vec3(m.up) || !vec3(m.out)) return null;
  if (!Array.isArray(m.reach) || m.reach.length !== 2) return null;
  if (!Array.isArray(m.pieces) || !m.pieces.length || m.pieces.length > LOGO_PIECES) return null;
  if (m.pieces.some((p) => !Array.isArray(p) || p.length !== LOGO_POINTS * 2)) return null;
  if (m.carve !== undefined && !carved(m.carve)) return null;
  if (m.facets !== undefined) {
    if (!Array.isArray(m.facets) || m.facets.length > LOGO_FACETS) return null;
    if (m.facets.some((f) => !Array.isArray(f) || f.length !== 9)) return null;
  }
  return m as LogoMark;
}

export function logoPoints(mark: LogoMark): number[] {
  const flat = mark.pieces.flat();
  while (flat.length < LOGO_PIECES * LOGO_POINTS * 2) flat.push(0);
  return flat;
}

export function logoFrame(mark: LogoMark, spin: number): number[] {
  const c = Math.cos(spin);
  const s = Math.sin(spin);
  const row = (d: Vec3) => {
    const x = d[0] * c + d[2] * s;
    const z = -d[0] * s + d[2] * c;
    const off = -(d[0] * mark.at[0] + d[1] * mark.at[1] + d[2] * mark.at[2]);
    return [x, d[1], z, off];
  };
  return [...row(mark.across), ...row(mark.up), ...row(mark.out), 0, 0, 0, 1];
}

export function logoLamp(mark: LogoMark, spin: number, lamp: Vec3): Vec3 {
  const m = logoFrame(mark, spin);
  const len = Math.hypot(...lamp) || 1;
  return [0, 1, 2].map(
    (r) =>
      ((m[r * 4] as number) * lamp[0] +
        (m[r * 4 + 1] as number) * lamp[1] +
        (m[r * 4 + 2] as number) * lamp[2]) /
      len,
  ) as Vec3;
}

export function logoCut(carve: LogoCarve | undefined): [number, number, number] {
  if (!carve || carve.depth <= 0) return [0, 1, 0];
  const height = carve.cut === "raised" ? carve.depth : -carve.depth;
  const wear = Math.max(0, Math.min(1, carve.wear));
  return [height, Math.max(1e-4, carve.bevel), wear];
}

export function logoFacets(
  mark: LogoMark,
): { corners: number[]; planes: number[]; steep: number } | null {
  if (!mark.carve?.ridge || !mark.facets?.length) return null;
  const corners: number[] = [];
  const planes: number[] = [];
  let steep = 0;
  for (let i = 0; i < LOGO_FACETS; i++) {
    const f = mark.facets[i];
    const [x1, y1, h1, x2, y2, h2, x3, y3, h3] = (f ?? Array(9).fill(0)) as number[] as [
      number,
      number,
      number,
      number,
      number,
      number,
      number,
      number,
      number,
    ];
    const det = (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1);
    if (Math.abs(det) < 1e-12) {
      corners.push(0, 0, 0, 0, 0, 0);
      planes.push(0, 0, 0);
      continue;
    }
    const a = ((h2 - h1) * (y3 - y1) - (h3 - h1) * (y2 - y1)) / det;
    const b = ((x2 - x1) * (h3 - h1) - (x3 - x1) * (h2 - h1)) / det;
    corners.push(x1, y1, x2, y2, x3, y3);
    planes.push(a, b, h1 - a * x1 - b * y1);
    steep = Math.max(steep, Math.hypot(a, b));
  }
  return steep > 0 ? { corners, planes, steep } : null;
}

export function logoBox(mark: LogoMark): [number, number, number] {
  let w = 0;
  let h = 0;
  for (const piece of mark.pieces) {
    for (let i = 0; i < piece.length; i += 2) {
      w = Math.max(w, Math.abs(piece[i] as number));
      h = Math.max(h, Math.abs(piece[i + 1] as number));
    }
  }
  const [height] = logoCut(mark.carve);
  return [w, h, SHADOW_REACH * Math.abs(height) + 0.002];
}

const logoVertexPars = /* glsl */ `
uniform mat4 uLogoFrame;
varying vec3 vLogoAt;
`;

const logoVertex = /* glsl */ `
vLogoAt = (uLogoFrame * modelMatrix * vec4(transformed, 1.0)).xyz;
`;

const logoFragmentPars = /* glsl */ `
uniform mat4 uLogoFrame;
uniform vec2 uLogoPoints[${LOGO_PIECES * LOGO_POINTS}];
uniform vec2 uLogoReach;
uniform vec3 uLogoCut;
uniform float uLogoRidge;
uniform vec2 uLogoFacetAt[${LOGO_FACETS * 3}];
uniform vec3 uLogoFacetPlane[${LOGO_FACETS}];
uniform vec3 uLogoBox;
uniform vec3 uLogoLamp;
varying vec3 vLogoAt;

// What the normal's stage leaves for the end of the shader.
vec3 logoFaceNormal = vec3(0.0, 0.0, 1.0);
float logoOn = 0.0;
float logoLean = 0.0;
float logoShade = 0.0;
float logoFaceTone = 0.0;

// 1 when an upward ray from p crosses the edge from a to b.
float logoCross(vec2 p, vec2 a, vec2 b) {
  if ((a.x > p.x) == (b.x > p.x)) return 0.0;
  return step(p.y, a.y + (b.y - a.y) * (p.x - a.x) / (b.x - a.x));
}

// x is the distance from p to the mark's nearest edge, negative inside the
// mark. yz is the way from that edge out of the mark.
vec3 logoField(vec2 p) {
  float best = 1e9;
  vec2 off = vec2(0.0, 1.0);
  float inside = 0.0;
  for (int i = 0; i < ${LOGO_PIECES}; i++) {
    float crossings = 0.0;
    for (int k = 0; k < ${LOGO_POINTS}; k++) {
      int next = k == ${LOGO_POINTS - 1} ? 0 : k + 1;
      vec2 a = uLogoPoints[i * ${LOGO_POINTS} + k];
      vec2 ba = uLogoPoints[i * ${LOGO_POINTS} + next] - a;
      float len = dot(ba, ba);
      // A missing piece is points of no area.
      if (len < 1e-12) continue;
      crossings += logoCross(p, a, a + ba);
      vec2 v = p - a - ba * clamp(dot(p - a, ba) / len, 0.0, 1.0);
      float d = dot(v, v);
      if (d < best) { best = d; off = v; }
    }
    inside = max(inside, mod(crossings, 2.0));
  }
  float d = sqrt(best);
  vec2 way = d > 1e-6 ? off / d : vec2(0.0, 1.0);
  return inside > 0.5 ? vec3(-d, -way) : vec3(d, way);
}

// A wall one bevel wide inside an edge at distance d: x is how much of the
// cut's height is reached, y the slope there. Wear rounds the wall over at
// its lip and its foot.
vec2 logoWall(float d) {
  float t = clamp(-d / uLogoCut.y, 0.0, 1.0);
  float on = step(d, 0.0) * step(t, 0.9999);
  return vec2(
    mix(t, t * t * (3.0 - 2.0 * t), uLogoCut.z),
    on * mix(1.0, 6.0 * t * (1.0 - t), uLogoCut.z)
  );
}

float logoSide(vec2 p, vec2 a, vec2 b) {
  return (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
}

// The facet p is on. xy is the facet's slope and z its height at p, in
// shares of the cut's height, and w is 1. All zero off the mark.
vec4 logoFacet(vec2 p) {
  for (int i = 0; i < ${LOGO_FACETS}; i++) {
    vec2 a = uLogoFacetAt[i * 3];
    vec2 b = uLogoFacetAt[i * 3 + 1];
    vec2 c = uLogoFacetAt[i * 3 + 2];
    // A missing facet is points of no area.
    if (abs(logoSide(c, a, b)) < 1e-12) continue;
    float s1 = logoSide(p, a, b);
    float s2 = logoSide(p, b, c);
    float s3 = logoSide(p, c, a);
    if (min(s1, min(s2, s3)) < 0.0 && max(s1, max(s2, s3)) > 0.0) continue;
    vec3 plane = uLogoFacetPlane[i];
    return vec4(plane.xy, dot(plane.xy, p) + plane.z, 1.0);
  }
  return vec4(0.0);
}

// The relief at p. x is its height off the face, yz how far the slope there
// tips the normal across and up the face.
vec3 logoRelief(vec2 p) {
  vec3 f = logoField(p);
  vec2 wall = logoWall(f.x);
  float steep = uLogoCut.x / uLogoCut.y;
  float h = uLogoCut.x * wall.x;
  vec2 tip = steep * wall.y * f.yz;
  return vec3(h, tip);
}
`;

const logoNormal = /* glsl */ `
logoFaceNormal = normal;
if (
  uLogoCut.x != 0.0 &&
  vLogoAt.z > uLogoReach.x && vLogoAt.z < uLogoReach.y &&
  abs(vLogoAt.x) < uLogoBox.x + uLogoBox.z && abs(vLogoAt.y) < uLogoBox.y + uLogoBox.z
) {
  // The face's way out as the camera sees it. Only a surface that looks that way is cut.
  vec3 logoOut = normalize(mat3(viewMatrix) * (vec3(0.0, 0.0, 1.0) * mat3(uLogoFrame)));
  vec2 tip = vec2(0.0);
  if (dot(normal, logoOut) > 0.05 && uLogoRidge > 0.5) {
    // Facets: the surface is left as it is and each facet's tone is set
    // from the way it falls against the lamp, 1 square towards it.
    // The cut may be real, its facets falling away from the face. The tone
    // they are held against is the face's own.
    logoOn = 1.0;
    logoFaceNormal = logoOut;
    vec4 facet = logoFacet(vLogoAt.xy);
    vec2 fall = -uLogoCut.x * facet.xy;
    float fell = length(fall);
    if (facet.w > 0.5 && fell > 1e-6) {
      vec2 lampWay = normalize(uLogoLamp.xy + vec2(-0.02, 0.03));
      logoLean = -0.675 + 0.325 * dot(fall / fell, lampWay);
    }
  } else if (dot(normal, logoOut) > 0.05) {
    logoOn = 1.0;
    vec3 relief = logoRelief(vLogoAt.xy);
    tip = relief.yz;
    normal = normalize(normal + mat3(viewMatrix) * (vec3(tip, 0.0) * mat3(uLogoFrame)));
    // A wall between this point and the lamp shades it. The walk goes as
    // far across the face as the lamp's ray takes to climb the cut's height.
    float flatWay = length(uLogoLamp.xy);
    if (uLogoLamp.z > 0.03 && flatWay > 1e-4) {
      vec2 way = uLogoLamp.xy / flatWay;
      float climb = uLogoLamp.z / flatWay;
      float tall = abs(uLogoCut.x);
      float span = min(tall / climb, ${SHADOW_REACH}.0 * tall);
      for (int i = 1; i <= 4; i++) {
        float run = span * float(i) / 4.0;
        float over = logoRelief(vLogoAt.xy + way * run).x - (relief.x + run * climb);
        logoShade = max(logoShade, smoothstep(0.0, 0.25 * tall, over));
      }
    }
    // A worn cut gathers dark at its foot.
    logoShade = max(logoShade, 0.45 * uLogoCut.z * clamp(-relief.x / abs(uLogoCut.x), 0.0, 1.0));
  }
  // How the wall leans against the lamp across the face, 1 full towards it
  // and -1 full away. A lamp square on the face is taken as from the upper
  // left, so the lean is never lost. Every wall of a sunk cut turns from a
  // lamp in front of the face, so its walls all start a third darker.
  float steep = abs(uLogoCut.x) / uLogoCut.y;
  float tipped = length(tip);
  if (tipped > 1e-5) {
    vec2 lampWay = normalize(uLogoLamp.xy + vec2(-0.02, 0.03));
    float hollow = uLogoCut.x < 0.0 ? 0.35 : 0.0;
    logoLean = clamp(1.6 * dot(tip / tipped, lampWay) - hollow, -1.0, 1.0) * min(1.0, tipped / steep);
  }
}
`;

const logoLights = /* glsl */ `
#if NUM_DIR_LIGHTS > 0
if (logoOn > 0.5) {
  IncidentLight faceLamp;
  ReflectedLight faceLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  getDirectionalLightInfo(directionalLights[0], faceLamp);
  RE_Direct(faceLamp, geometryPosition, logoFaceNormal, geometryViewDir, geometryClearcoatNormal, material, faceLight);
  logoFaceTone = faceLight.directDiffuse.r + faceLight.directSpecular.r;
}
#endif
`;

const logoFragment = /* glsl */ `
gl_FragColor.r *= 1.0 - logoShade;
// Green is above zero only on the logo's own face, which is how the dither
// knows a cell is the logo's. Everywhere else it is zero, and stays zero where
// a cell on her outline is a blend of her and the background.
gl_FragColor.g = logoOn > 0.5 ? max(logoFaceTone, 0.012) : 0.0;
gl_FragColor.a = 0.5 + 0.4 * logoLean;
`;

export type LogoHandle = {
  show(mark: LogoMark | null): void;
  turn(spin: number, lamp: Vec3): void;
};

/**
 * Green gets the face's uncut tone and alpha each wall's lean to the lamp, both read by the dither
 * (shader.ts). Alpha 0.5 means no lean.
 */
export function logoMaterial(material: Material): LogoHandle {
  const points = Array.from({ length: LOGO_PIECES * LOGO_POINTS }, () => new Vector2());
  const uniforms = {
    uLogoFrame: { value: new Matrix4() },
    uLogoPoints: { value: points },
    uLogoReach: { value: new Vector2(1, -1) },
    uLogoCut: { value: new Vector3(0, 1, 0) },
    uLogoRidge: { value: 0 },
    uLogoFacetAt: { value: Array.from({ length: LOGO_FACETS * 3 }, () => new Vector2()) },
    uLogoFacetPlane: { value: Array.from({ length: LOGO_FACETS }, () => new Vector3()) },
    uLogoBox: { value: new Vector3() },
    uLogoLamp: { value: new Vector3(0, 0, 1) },
  };
  let shown: LogoMark | null = null;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("void main() {", `${logoVertexPars}void main() {`)
      .replace("#include <project_vertex>", `#include <project_vertex>${logoVertex}`);
    shader.fragmentShader = shader.fragmentShader
      .replace("void main() {", `${logoFragmentPars}void main() {`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>${logoNormal}`)
      .replace("#include <lights_fragment_end>", `#include <lights_fragment_end>${logoLights}`)
      .replace("#include <dithering_fragment>", `#include <dithering_fragment>${logoFragment}`);
  };
  type Sixteen = Parameters<Matrix4["set"]>;
  return {
    show(mark) {
      shown = mark;
      if (!mark) {
        uniforms.uLogoReach.value.set(1, -1);
        uniforms.uLogoCut.value.set(0, 1, 0);
        uniforms.uLogoRidge.value = 0;
        return;
      }
      const flat = logoPoints(mark);
      points.forEach((p, i) => {
        p.set(flat[i * 2] as number, flat[i * 2 + 1] as number);
      });
      uniforms.uLogoReach.value.set(mark.reach[0], mark.reach[1]);
      const [height, bevel, wear] = logoCut(mark.carve);
      const facets = logoFacets(mark);
      uniforms.uLogoRidge.value = facets ? 1 : 0;
      if (facets) {
        uniforms.uLogoFacetAt.value.forEach((p, i) => {
          p.set(facets.corners[i * 2] as number, facets.corners[i * 2 + 1] as number);
        });
        uniforms.uLogoFacetPlane.value.forEach((p, i) => {
          p.set(
            facets.planes[i * 3] as number,
            facets.planes[i * 3 + 1] as number,
            facets.planes[i * 3 + 2] as number,
          );
        });
      }
      uniforms.uLogoCut.value.set(height, bevel, wear);
      uniforms.uLogoBox.value.set(...logoBox(mark));
    },
    turn(spin, lamp) {
      if (!shown) return;
      uniforms.uLogoFrame.value.set(...(logoFrame(shown, spin) as Sixteen));
      uniforms.uLogoLamp.value.set(...logoLamp(shown, spin, lamp));
    },
  };
}
