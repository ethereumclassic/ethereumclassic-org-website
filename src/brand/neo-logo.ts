export type Point = readonly [number, number];

const P = {
  tipT: [0, 0],
  cTL: [-295.37, 449.66],
  cTR: [295.37, 449.66],
  notchT: [0, 323.81],
  rT: [0, 384.58],
  rL: [-309.02, 516.33],
  rR: [309.02, 516.33],
  rB: [0, 684.35],
  split: [0, 534.47],
  cBL: [-300.83, 585.94],
  cBR: [300.83, 585.94],
  notchB: [0, 756.46],
  tipB: [0, 1000],
} as const satisfies Record<string, Point>;

const pieces: Point[][] = [
  [P.tipT, P.cTR, P.notchT, P.cTL],
  [P.rT, P.rR, P.rB, P.rL],
  [P.cBL, P.notchB, P.cBR, P.tipB],
];

export const neoModes = ["solid", "tones", "outline"] as const;
export type NeoMode = (typeof neoModes)[number];

export const defaultInk = "#3cba3c";

export const outlineStroke = 9;

export const neoHalf = 309.02;
const half = neoHalf;
const num = (v: number) => String(Math.round(v * 100) / 100);
const path = (pts: readonly Point[]) => `M${pts.map(([x, y]) => `${num(x)} ${num(y)}`).join(" ")}Z`;

export const neoPieces: readonly (readonly Point[])[] = pieces;

export const neoSolidPaths: readonly string[] = pieces.map(path);

export const neoViewBox = `${num(-half)} 0 ${num(2 * half)} 1000`;

const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
const toHex = (c: number[]) =>
  `#${c
    .map((v) =>
      Math.round(Math.max(0, Math.min(255, v)))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
export const luma = (hex: string) => {
  const [r = 0, g = 0, b = 0] = rgb(hex);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};
const mix = (hex: string, to: string, m: number) => {
  const b = rgb(to);
  return toHex(rgb(hex).map((v, i) => v + ((b[i] ?? 0) - v) * m));
};

export function normaliseHex(value: string): string | undefined {
  const v = value.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(v)) return v;
  if (/^#[0-9a-f]{3}$/.test(v)) return `#${[...v.slice(1)].map((c) => c + c).join("")}`;
  return undefined;
}

function tone(ink: string, t: number): string {
  const l = luma(ink);
  let s = t;
  if (l > 0.9) s = Math.min(0, t - 0.15) * 1.4;
  else if (l < 0.1) s = Math.max(0, t + 0.45);
  return s > 0 ? mix(ink, "#ffffff", s) : mix(ink, "#000000", -s);
}

export function neoLogoSvg(mode: NeoMode, ink: string = defaultInk): string {
  let body: string;
  if (mode === "solid") {
    body = `<g fill="${ink}">${pieces.map((q) => `<path d="${path(q)}"/>`).join("")}</g>`;
  } else if (mode === "tones") {
    const steps = [0.14, 0, -0.28];
    body = pieces
      .map((q, i) => `<path fill="${tone(ink, steps[i] ?? 0)}" d="${path(q)}"/>`)
      .join("");
  } else {
    body = `<g fill="none" stroke="${ink}" stroke-width="${outlineStroke}" stroke-linejoin="miter">${pieces.map((q) => `<path d="${path(q)}"/>`).join("")}</g>`;
  }
  const pad = mode === "outline" ? 20 : 0;
  const w = 2 * half + 2 * pad;
  const h = 1000 + 2 * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${num(-half - pad)} ${num(-pad)} ${num(w)} ${num(h)}" width="${num(w)}" height="${num(h)}" role="img" aria-label="Ethereum Classic">${body}</svg>\n`;
}

export function neoLogoFile(mode: NeoMode, ink: string = defaultInk): string {
  return ink === defaultInk ? `neo-logo-${mode}.svg` : `neo-logo-${mode}-${ink.slice(1)}.svg`;
}
