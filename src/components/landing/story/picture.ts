// `pnpm landing:placeholder` renders the SVG and stills from these numbers. Rerun it after a
// change, and match COLS and ROWS in .statue-box (landing/story.css).

import type { Cam } from "./cams";

export const HERO_CAM: Cam = {
  t: [0.146, 0.414, 0.01],
  d: 2.824,
  yaw: -0.06,
  pitch: 0.02,
  spin: 0.297,
};

export const COLS = 27;
export const ROWS = 50;

export const FINE = 3;
export const GRID_COLS = COLS * FINE;
export const GRID_ROWS = ROWS * FINE;

export const COARSEST = 28;
export const FINEST = 2;
export const FINEST_DENSE = 1.5;

export function stageSize(stage: number, first: number, dpr: number): number {
  const finest = dpr >= 2 ? FINEST_DENSE : FINEST;
  if (stage >= 5) return finest;
  const from = Math.max(finest, Math.min(COARSEST, first));
  return Math.max(finest, Math.round(from * (finest / from) ** (stage / 5)));
}

export const WINDOW = {
  u0: -0.04592 - (COLS / 2) * (0.75112 / (ROWS - 2)),
  u1: -0.04592 + (COLS / 2) * (0.75112 / (ROWS - 2)),
  v0: -0.15732 - (ROWS / 2) * (0.75112 / (ROWS - 2)),
  v1: -0.15732 + (ROWS / 2) * (0.75112 / (ROWS - 2)),
};

export type Frame = { x: number; y: number; w: number; h: number };

export type Lens = { cx: number; cy: number; sx: number; sy: number };

export function lensFor(frame: Frame, W: number, H: number): Lens {
  const du = (WINDOW.u1 - WINDOW.u0) / frame.w;
  const dv = (WINDOW.v1 - WINDOW.v0) / frame.h;
  const left = WINDOW.u0 - frame.x * du;
  const top = WINDOW.v1 + frame.y * dv;
  return { cx: left + (W * du) / 2, cy: top - (H * dv) / 2, sx: (W * du) / 2, sy: (H * dv) / 2 };
}

export const PICTURE_LENS: Lens = {
  cx: (WINDOW.u0 + WINDOW.u1) / 2,
  cy: (WINDOW.v0 + WINDOW.v1) / 2,
  sx: (WINDOW.u1 - WINDOW.u0) / 2,
  sy: (WINDOW.v1 - WINDOW.v0) / 2,
};
