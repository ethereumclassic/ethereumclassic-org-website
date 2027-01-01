import { type Mesh, type Object3D, PerspectiveCamera, Vector3 } from "three";
import type { Box } from "./avoid";
import { type Cam, type CamConfig, FOV, placeCamera, SHAPES, type Shape } from "./cams";

export type { Box };

export type Frames = { subjects: Int32Array[]; boxes: Record<Shape, Box[]> };

const ORDER: Shape[] = ["portrait", "square", "landscape"];
const aspectOf = (s: Shape) => SHAPES[s].w / SHAPES[s].h;
const MAX_POINTS = 5000;

/**
 * A built model names its framing vertices in the mesh extras (`framePoints`, one bit per vertex,
 * base64) so every build frames alike.
 */
export function samplePoints(root: Object3D): Float32Array {
  const saved = root.rotation.y;
  root.rotation.y = 0;
  root.updateMatrixWorld(true);
  let total = 0;
  root.traverse((o) => {
    const m = o as Mesh;
    if (m.isMesh) total += m.geometry.getAttribute("position").count;
  });
  const stride = Math.max(1, Math.floor(total / MAX_POINTS));
  const v = new Vector3();
  const all: number[] = [];
  let k = 0;
  root.traverse((o) => {
    const m = o as Mesh;
    if (!m.isMesh) return;
    const pos = m.geometry.getAttribute("position");
    const named = typeof m.userData.framePoints === "string" ? atob(m.userData.framePoints) : "";
    for (let i = 0; i < pos.count; i++, k++) {
      if (named ? !(named.charCodeAt(i >> 3) & (1 << (i & 7))) : k % stride) continue;
      v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
      all.push(v.x, v.y, v.z);
    }
  });
  root.rotation.y = saved;
  root.updateMatrixWorld(true);
  return new Float32Array(all);
}

const cam3 = new PerspectiveCamera(FOV, 1, 0.02, 30);
const tmp = new Vector3();

export const rotY = (pts: Float32Array, spin: number) => {
  const c = Math.cos(spin);
  const s = Math.sin(spin);
  const out = new Float32Array(pts.length);
  for (let i = 0; i < pts.length; i += 3) {
    const x = pts[i] as number;
    const z = pts[i + 2] as number;
    out[i] = x * c + z * s;
    out[i + 1] = pts[i + 1] as number;
    out[i + 2] = -x * s + z * c;
  }
  return out;
};

function bounds(pts: Float32Array, idx: Int32Array | null, cam: PerspectiveCamera): Box {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  const n = idx ? idx.length : pts.length / 3;
  for (let j = 0; j < n; j++) {
    const i = (idx ? (idx[j] as number) : j) * 3;
    tmp.set(pts[i] as number, pts[i + 1] as number, pts[i + 2] as number).project(cam);
    const x = tmp.x * 0.5 + 0.5;
    const y = 0.5 - tmp.y * 0.5;
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  return [x0, y0, x1, y1];
}

export function buildFrames(points: Float32Array, refs: CamConfig): Frames {
  const stops = refs.landscape.length;
  const subjects: Int32Array[] = [];
  const boxes = { portrait: [], square: [], landscape: [] } as Record<Shape, Box[]>;
  const count = points.length / 3;
  for (let s = 0; s < stops; s++) {
    const inAll = new Uint8Array(count).fill(1);
    const inLand = new Uint8Array(count);
    for (const shape of ORDER) {
      const c = refs[shape][s] as Cam;
      const pts = rotY(points, c.spin ?? 0);
      cam3.aspect = aspectOf(shape);
      cam3.updateProjectionMatrix();
      placeCamera(cam3, c);
      for (let i = 0; i < count; i++) {
        tmp
          .set(pts[i * 3] as number, pts[i * 3 + 1] as number, pts[i * 3 + 2] as number)
          .project(cam3);
        const vis = tmp.z > -1 && tmp.z < 1 && Math.abs(tmp.x) <= 1 && Math.abs(tmp.y) <= 1;
        if (!vis) inAll[i] = 0;
        if (vis && shape === "landscape") inLand[i] = 1;
      }
    }
    const pickFrom = (mask: Uint8Array) => [...mask.keys()].filter((i) => mask[i]);
    let pick = pickFrom(inAll);
    if (pick.length < 40) pick = pickFrom(inLand);
    if (pick.length < 4) pick = [...inAll.keys()];
    const idx = Int32Array.from(pick);
    subjects.push(idx);
    for (const shape of ORDER) {
      const c = refs[shape][s] as Cam;
      cam3.aspect = aspectOf(shape);
      cam3.updateProjectionMatrix();
      placeCamera(cam3, c);
      boxes[shape].push(bounds(rotY(points, c.spin ?? 0), idx, cam3));
    }
  }
  return { subjects, boxes };
}

function weights(aspect: number): Record<Shape, number> {
  const la = Math.log(aspect);
  const ls = ORDER.map((s) => Math.log(aspectOf(s))) as [number, number, number];
  const w: Record<Shape, number> = { portrait: 0, square: 0, landscape: 0 };
  if (la <= ls[0]) w.portrait = 1;
  else if (la >= ls[2]) w.landscape = 1;
  else {
    const k = la < ls[1] ? 0 : 1;
    const f = (la - (ls[k] as number)) / ((ls[k + 1] as number) - (ls[k] as number));
    w[ORDER[k] as Shape] = 1 - f;
    w[ORDER[k + 1] as Shape] = f;
  }
  return w;
}

const fitScale = (box: Box, cut: Box) =>
  Math.max(
    0,
    Math.min((cut[2] - cut[0]) / (box[2] - box[0]), (cut[3] - cut[1]) / (box[3] - box[1])),
  );

export function clearBox(box: Box, avoid: Box[]): Box {
  let b = box;
  for (const a of avoid) {
    if (a[0] >= b[2] || a[2] <= b[0] || a[1] >= b[3] || a[3] <= b[1]) continue;
    const sides: Box[] = [
      [Math.max(b[0], a[2]), b[1], b[2], b[3]],
      [b[0], b[1], Math.min(b[2], a[0]), b[3]],
      [b[0], Math.max(b[1], a[3]), b[2], b[3]],
      [b[0], b[1], b[2], Math.min(b[3], a[1])],
    ];
    const best = sides.reduce((x, y) => (fitScale(b, y) > fitScale(b, x) ? y : x));
    if (fitScale(b, best) >= 0.35) b = best;
  }
  return b;
}

const NUDGE: number[] = [-0.07];
const nudge = (b: Box, stop: number): Box => {
  const dx = NUDGE[stop] ?? 0;
  return [b[0] + dx, b[1], b[2] + dx, b[3]];
};

export function solveStop(
  points: Float32Array,
  frames: Frames,
  refs: CamConfig,
  stop: number,
  W: number,
  H: number,
  avoid: Box[] = [],
): Cam {
  const w = weights(W / H);
  const mix = (f: (s: Shape) => number) => ORDER.reduce((a, s) => a + w[s] * f(s), 0);
  const ref = (s: Shape) => refs[s][stop] as Cam;
  const yaw = mix((s) => ref(s).yaw);
  const pitch = mix((s) => ref(s).pitch);
  const spin = mix((s) => ref(s).spin ?? 0);
  const box = clearBox(
    nudge(
      [0, 1, 2, 3].map((k) => mix((s) => (frames.boxes[s][stop] as Box)[k] as number)) as Box,
      stop,
    ),
    avoid,
  );
  const idx = frames.subjects[stop] as Int32Array;
  const pts = rotY(points, spin);
  const near = ORDER.reduce((a, s) => (w[s] > w[a] ? s : a), "landscape" as Shape);
  const c: Cam = { t: [...ref(near).t] as Cam["t"], d: mix((s) => ref(s).d), yaw, pitch, spin };
  cam3.aspect = W / H;
  cam3.updateProjectionMatrix();
  const right = new Vector3();
  const up = new Vector3();
  const fwd = new Vector3();
  const bw = (box[2] - box[0]) * W;
  const bh = (box[3] - box[1]) * H;
  for (let it = 0; it < 12; it++) {
    placeCamera(cam3, c);
    let b = bounds(pts, idx, cam3);
    const k = Math.max(((b[2] - b[0]) * W) / bw, ((b[3] - b[1]) * H) / bh);
    c.d = Math.max(0.1, c.d * k);
    placeCamera(cam3, c);
    b = bounds(pts, idx, cam3);
    const dx = ((box[0] + box[2]) / 2 - (b[0] + b[2]) / 2) * W;
    const dy = ((box[1] + box[3]) / 2 - (b[1] + b[3]) / 2) * H;
    if (Math.abs(k - 1) < 0.002 && Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) break;
    cam3.matrixWorld.extractBasis(right, up, fwd);
    const wpp = (2 * c.d * Math.tan((FOV * Math.PI) / 360)) / H;
    c.t = [
      c.t[0] - right.x * dx * wpp + up.x * dy * wpp,
      c.t[1] - right.y * dx * wpp + up.y * dy * wpp,
      c.t[2] - right.z * dx * wpp + up.z * dy * wpp,
    ];
  }
  return c;
}

export function solveAll(
  points: Float32Array,
  frames: Frames,
  refs: CamConfig,
  W: number,
  H: number,
  avoid: Box[][] = [],
): Cam[] {
  return refs.landscape.map((_, i) => solveStop(points, frames, refs, i, W, H, avoid[i] ?? []));
}
