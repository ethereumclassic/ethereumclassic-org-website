import type { PerspectiveCamera } from "three";

export type Cam = {
  t: [number, number, number];
  d: number;
  yaw: number;
  pitch: number;
  spin?: number;
};
export type Shape = "landscape" | "portrait" | "square";
export type CamConfig = Record<Shape, Cam[]>;

export const FOV = 28;

export const SHAPES: Record<Shape, { w: number; h: number }> = {
  landscape: { w: 1440, h: 900 },
  portrait: { w: 390, h: 844 },
  square: { w: 900, h: 900 },
};

export function placeCamera(cam: PerspectiveCamera, c: Cam, yawAdd = 0, pitchAdd = 0) {
  const yaw = c.yaw + yawAdd;
  const pitch = c.pitch + pitchAdd;
  cam.position.set(
    c.t[0] + Math.sin(yaw) * Math.cos(pitch) * c.d,
    c.t[1] + Math.sin(pitch) * c.d,
    c.t[2] + Math.cos(yaw) * Math.cos(pitch) * c.d,
  );
  cam.lookAt(c.t[0], c.t[1], c.t[2]);
  cam.updateMatrixWorld();
}

/**
 * The bottom of her plinth is flat and must never show, so the eye stays at least this far above
 * it, in model units.
 */
const CLEAR = 0.03;

export function eyeFloor(points: Float32Array): number {
  let low = Infinity;
  for (let i = 1; i < points.length; i += 3) low = Math.min(low, points[i] as number);
  return low + CLEAR;
}

export function lowestPitch(c: Pick<Cam, "t" | "d">, floor: number): number {
  return Math.asin(Math.max(-1, Math.min(1, (floor - c.t[1]) / c.d)));
}

export const SWAY_PITCH = 0.035;

export const restingPitch = (c: Pick<Cam, "t" | "d" | "pitch">, floor: number): number =>
  Math.max(c.pitch, lowestPitch(c, floor) + SWAY_PITCH);

export const CAMS: CamConfig = {
  landscape: [
    { t: [0.043, 0.526, 0.002], d: 1.587, yaw: -0.06, pitch: 0.02, spin: 0.297 },
    { t: [-0.25, -0.745, 0.034], d: 1.266, yaw: 0.12, pitch: 0.3, spin: 0 },
    { t: [-0.456, -0.398, 0.063], d: 1.964, yaw: -0.05, pitch: 0.04, spin: -0.4 },
    { t: [0.197, 0.397, -0.012], d: 1.118, yaw: -0.12, pitch: -0.04, spin: 0 },
    { t: [-0.136, 0.685, 0.129], d: 0.692, yaw: 0.38, pitch: 0.05, spin: 0.541 },
    { t: [-0.87, 0.069, -0.344], d: 5.088, yaw: -0.257, pitch: -0.548, spin: -0.332 },
  ],
  portrait: [
    { t: [0.07, 0.104, 0.001], d: 4.123, yaw: -0.06, pitch: 0.02, spin: 0.262 },
    { t: [-0.062, -1.061, 0.11], d: 2.543, yaw: 0.12, pitch: 0.3, spin: 0 },
    { t: [-0.284, -0.424, 0.073], d: 2.506, yaw: -0.05, pitch: 0.04, spin: -0.4 },
    { t: [0.22, 0.126, -0.02], d: 3.908, yaw: -0.12, pitch: -0.04, spin: 0.227 },
    { t: [-0.055, 0.598, 0.1], d: 0.993, yaw: 0.38, pitch: 0.05, spin: 0 },
    { t: [0.043, -0.018, -0.158], d: 5.066, yaw: -0.257, pitch: -0.548, spin: -0.07 },
  ],
  square: [
    { t: [0.023, 0.276, 0.005], d: 3.108, yaw: -0.06, pitch: 0.02, spin: 0.314 },
    { t: [-0.305, -0.633, 0.006], d: 2.026, yaw: 0.12, pitch: 0.3, spin: 0 },
    { t: [-0.531, -0.322, 0.057], d: 1.451, yaw: -0.05, pitch: 0.04, spin: -0.4 },
    { t: [0.068, 0.48, -0.024], d: 2.144, yaw: -0.12, pitch: -0.04, spin: 0 },
    { t: [-0.151, 0.618, 0.138], d: 0.79, yaw: 0.38, pitch: 0.05, spin: 0 },
    { t: [-1.375, 0.048, -0.489], d: 8.322, yaw: -0.257, pitch: -0.548, spin: -0.279 },
  ],
};
