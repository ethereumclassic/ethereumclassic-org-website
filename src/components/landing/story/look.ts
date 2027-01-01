// Angles are in degrees, azimuth 0 in front of her and 90 to her left as seen, elevation 0 level.

export type Lamp = { i: number; az: number; el: number };
export type Theme = "dark" | "light";
export type Look = {
  key: Lamp;
  roughness: number;
  metalness: number;
  exposure: number;
  gamma: number;
  black: number;
  white: number;
  invert: number;
  clean: number;
  orbit: number;
  period: number;
};

const DARK: Look = {
  key: { i: 4.32, az: 72, el: 36 },
  roughness: 0.55,
  metalness: 0.54,
  exposure: 0.93,
  gamma: 0.5,
  black: 0,
  white: 0.92,
  invert: 0,
  clean: 0,
  orbit: 0.72,
  period: 29.5,
};

const LIGHT: Look = {
  ...DARK,
  invert: 1,
  gamma: 0.65,
  exposure: 1.1,
  black: 0.1,
  white: 0.8,
  clean: 0,
  metalness: 0,
  roughness: 1,
};

export const LOOKS: Record<Theme, Look> = { dark: DARK, light: LIGHT };

export function lampPosition(l: Lamp): [number, number, number] {
  const az = (l.az * Math.PI) / 180;
  const el = (l.el * Math.PI) / 180;
  return [Math.sin(az) * Math.cos(el) * 4, Math.sin(el) * 4, Math.cos(az) * Math.cos(el) * 4];
}

export function themeNow(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}
