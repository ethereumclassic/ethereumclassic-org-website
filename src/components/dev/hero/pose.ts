import { PerspectiveCamera, Vector3 } from "three";
import { CAMS, type Cam, eyeFloor, FOV, placeCamera, restingPitch } from "../../landing/story/cams";
import { poseBounds, seatHeld, seatPose } from "../../landing/story/engine";
import { buildFrames, type Frames, rotY, solveStop } from "../../landing/story/frame";
import { HERO_CAM, lensFor } from "../../landing/story/picture";
import { TWEAKS } from "../../landing/story/poses";
import type { Box } from "../../landing/story/seat";
import {
  applyTweak,
  type Pose,
  poseFor,
  type Size,
  type Tweak,
  textOffsetFor,
  tweakFor,
  tweakOf,
} from "../../landing/story/tweaks";
import type { Layout } from "./layout";

export type HeroCam = Pose["cam"];

export type Place = { x: number; y: number; h: number };

export type Span = { u0: number; u1: number; v0: number; v1: number };

export const SHARED: Size = { w: 1440, h: 900 };

const plainLens = () => ({ cx: 0, cy: 0, sy: Math.tan((FOV * Math.PI) / 360) });

const solving = new WeakMap<Float32Array, { frames: Frames; cams: Map<string, Cam> }>();

function solvedCam(points: Float32Array, stop: number, size: Size, avoid?: Box[]): Cam {
  let own = solving.get(points);
  if (!own) {
    own = { frames: buildFrames(points, CAMS), cams: new Map() };
    solving.set(points, own);
  }
  const key = JSON.stringify([stop, size.w, size.h, avoid ?? null]);
  let cam = own.cams.get(key);
  if (!cam) {
    cam = solveStop(points, own.frames, CAMS, stop, size.w, size.h, avoid);
    own.cams.set(key, cam);
  }
  return cam;
}

export function heroBase(l: Layout): Pose {
  const lens = l.box && l.box.w > 0 && l.box.h > 0 ? lensFor(l.box, l.W, l.H) : plainLens();
  return poseFor(HERO_CAM, lens, 0, l.W / l.H);
}

export function basePose(points: Float32Array, stop: number, l: Layout): Pose {
  if (stop === 0) return heroBase(l);
  return poseFor(solvedCam(points, stop, { w: l.W, h: l.H }), plainLens(), stop, l.W / l.H);
}

export function shippedCam(
  points: Float32Array,
  stop: number,
  size: Size,
  tweaks: readonly Tweak[] = TWEAKS,
): HeroCam {
  const cam = stop === 0 ? HERO_CAM : solvedCam(points, stop, size);
  const base = poseFor(cam, { cx: 0, cy: 0, sy: 1 }, stop, size.w / size.h);
  const found = tweakFor(stop, size.w / size.h, tweaks, size);
  return (found ? applyTweak(base, found.tweak, found.weight) : base).cam;
}

export function heroCam(size: Size, tweaks: readonly Tweak[] = TWEAKS): HeroCam {
  return shippedCam(new Float32Array(0), 0, size, tweaks);
}

export function fitsOf(stop: number, size: Size, tweaks: readonly Tweak[] = TWEAKS): Tweak["fits"] {
  return tweakFor(stop, size.w / size.h, tweaks, size)?.tweak.fits;
}

export function tunedPose(
  points: Float32Array,
  stop: number,
  l: Layout,
  tweaks: readonly Tweak[] = TWEAKS,
): Pose {
  const size = { w: l.W, h: l.H };
  const base = basePose(points, stop, l);
  const found = tweakFor(stop, l.W / l.H, tweaks, size);
  const pose = found
    ? applyTweak(base, found.tweak, found.weight)
    : stop === 0
      ? base
      : poseFor(solvedCam(points, stop, size, l.avoid[stop] ?? []), plainLens(), stop, l.W / l.H);
  return { ...pose, cam: { ...pose.cam, pitch: restingPitch(pose.cam, eyeFloor(points)) } };
}

export function seated(points: Float32Array, pose: Pose, l: Layout): Pose {
  return seatPose(points, pose, l.rooms[pose.stop], l.W, l.H);
}

export function shippedPose(
  points: Float32Array,
  stop: number,
  l: Layout,
  tweaks: readonly Tweak[] = TWEAKS,
): Pose {
  const held = tweakFor(stop, l.W / l.H, tweaks, { w: l.W, h: l.H })?.held ?? 0;
  const tuned = tunedPose(points, stop, l, tweaks);
  return seatHeld(points, tuned, l.rooms[stop], l.W, l.H, held);
}

export function seatActs(points: Float32Array, pose: Pose, l: Layout): boolean {
  return seated(points, pose, l) !== pose;
}

export function seatMoves(points: Float32Array, pose: Pose, l: Layout): boolean {
  const { lens } = seated(points, pose, l);
  const far = (a: number, b: number) => Math.abs(a - b) > 1e-6;
  return far(lens.cx, pose.lens.cx) || far(lens.cy, pose.lens.cy) || far(lens.sy, pose.lens.sy);
}

const eye = new PerspectiveCamera(FOV, 1, 0.02, 30);
const seen = new Vector3();

export function pointsUnder(points: Float32Array, p: Pose, W: number, H: number): Float32Array {
  placeCamera(eye, p.cam);
  if (p.cam.roll) {
    eye.rotateZ(p.cam.roll);
    eye.updateMatrixWorld();
  }
  const pts = rotY(points, p.cam.spin);
  const { cx, cy, sy } = p.lens;
  const sx = (sy * W) / H;
  const out = new Float32Array((pts.length / 3) * 2);
  let n = 0;
  for (let i = 0; i < pts.length; i += 3) {
    seen
      .set(pts[i] as number, pts[i + 1] as number, pts[i + 2] as number)
      .applyMatrix4(eye.matrixWorldInverse);
    if (seen.z > -0.02) continue;
    out[n++] = (seen.x / -seen.z - (cx - sx)) / (2 * sx);
    out[n++] = (cy + sy - seen.y / -seen.z) / (2 * sy);
  }
  return out.subarray(0, n);
}

export function spanUnder(points: Float32Array, cam: HeroCam): Span | null {
  const pose: Pose = { stop: 0, aspect: 1, cam, lens: { cx: 0, cy: 0, sy: 1 } };
  const b = poseBounds(points, pose, 1, 1, false);
  return b && { u0: 2 * b[0] - 1, u1: 2 * b[2] - 1, v0: 1 - 2 * b[3], v1: 1 - 2 * b[1] };
}

export function placeOf(span: Span, lens: Pose["lens"], W: number, H: number): Place {
  const sx = (lens.sy * W) / H;
  return {
    x: ((span.u0 + span.u1) / 2 - (lens.cx - sx)) / (2 * sx),
    y: (lens.cy + lens.sy - (span.v0 + span.v1) / 2) / (2 * lens.sy),
    h: (span.v1 - span.v0) / (2 * lens.sy),
  };
}

export function lensAt(span: Span, place: Place, W: number, H: number): Pose["lens"] {
  const sy = (span.v1 - span.v0) / (2 * place.h);
  const sx = (sy * W) / H;
  return {
    cx: (span.u0 + span.u1) / 2 + sx * (1 - 2 * place.x),
    cy: (span.v0 + span.v1) / 2 + sy * (2 * place.y - 1),
    sy,
  };
}

export function boxAt(span: Span, place: Place, W: number, H: number): Box {
  const w = ((span.u1 - span.u0) / (span.v1 - span.v0)) * place.h * (H / W);
  return [place.x - w / 2, place.y - place.h / 2, place.x + w / 2, place.y + place.h / 2];
}

export function slide(place: Place, dx: number, dy: number): Place {
  return { x: place.x + dx, y: place.y + dy, h: place.h };
}

export const ZOOM = { min: 0.05, max: 20 };

export function zoom(place: Place, k: number, at: { x: number; y: number } = place): Place {
  const h = Math.max(ZOOM.min, Math.min(ZOOM.max, place.h * k));
  const by = h / place.h;
  return { x: at.x + (place.x - at.x) * by, y: at.y + (place.y - at.y) * by, h };
}

export function poseAt(span: Span, cam: HeroCam, place: Place, l: Layout, stop = 0): Pose {
  return { stop, aspect: l.W / l.H, cam, lens: lensAt(span, place, l.W, l.H) };
}

export function tweakAt(
  points: Float32Array,
  pose: Pose,
  l: Layout,
  placed = false,
  tweaks: readonly Tweak[] = TWEAKS,
): Tweak {
  const size = { w: l.W, h: l.H };
  const fits = fitsOf(pose.stop, size, tweaks);
  const offset = textOffsetFor(pose.stop, size, tweaks);
  return {
    ...tweakOf(basePose(points, pose.stop, l), pose, offset ? { offset } : undefined),
    ...(placed ? { seat: false as const } : {}),
    ...(fits ? { fits } : {}),
  };
}
