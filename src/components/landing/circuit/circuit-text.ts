import type { CircuitItem } from "./circuit-data";

export type Tier = "m" | "t" | "d";
export const TIERS: readonly Tier[] = ["m", "t", "d"];
/** Height of .cx-date including the gap before the title. */
export const DATE_HEIGHT = 18;

export const CAPTION_WIDTH: Record<Tier, { etc: number; eth: number }> = {
  m: { etc: 232, eth: 232 },
  t: { etc: 584, eth: 584 },
  d: { etc: 380, eth: 300 },
};

const CHARS =
  " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~·";

/**
 * Advance widths in px for CHARS without letter spacing, measured in headless Chromium at the
 * captions' font sizes.
 */
const WIDTHS = {
  title28: [
    6, 8, 8, 18, 16, 19, 26, 4, 9, 9, 17, 15, 6, 11, 6, 13, 17, 12, 16, 14, 16, 15, 16, 13, 15, 16,
    6, 6, 14, 15, 14, 13, 24, 19, 18, 19, 21, 18, 16, 21, 22, 10, 12, 20, 17, 24, 22, 22, 18, 22,
    19, 16, 18, 20, 19, 28, 20, 19, 17, 8, 13, 9, 13, 13, 6, 14, 16, 14, 16, 14, 9, 15, 16, 8, 8,
    16, 8.95, 25, 16, 16, 16, 16, 12, 12, 9, 16, 15, 22, 14, 15, 13, 10, 7, 10, 17, 6,
  ],
  title23: [
    5, 7, 7, 15, 13, 16, 22, 3, 7, 7, 14, 13, 5, 9, 5, 11, 14, 10, 13, 12, 13, 12, 13, 11, 12, 13,
    5, 5, 12, 13, 12, 11, 19, 16, 15, 16, 17, 14, 13, 17, 18, 8, 10, 17, 14, 20, 18, 18, 14, 18, 15,
    13, 15, 17, 16, 23, 16, 15, 14, 7, 11, 7, 11, 10, 5, 12, 13, 11, 13, 12, 8, 12, 14, 6, 6, 13, 7,
    21, 14, 13, 13, 13, 10, 10, 8, 13, 12, 18, 12, 12, 10, 9, 6, 9, 14, 5,
  ],
  eth22: [
    5, 6, 6, 14, 13, 15, 21, 3, 7, 7, 14, 12, 5, 9, 5, 11, 14, 9, 12, 11, 12, 12, 12, 11, 12, 13, 5,
    5, 11, 12, 11, 10, 19, 15, 14, 15, 17, 14, 13, 16, 18, 8, 9, 16, 13, 19, 17, 17, 14, 17, 15, 13,
    14, 16, 15, 22, 16, 15, 14, 7, 11, 7, 10, 10, 5, 11, 13, 11, 13, 11, 7, 12, 13, 6, 6, 12, 6, 20,
    13, 12, 13, 13, 9, 10, 7, 13, 12, 17, 11, 12, 10, 8, 5, 8, 14, 5,
  ],
  eth19: [
    4, 6, 6, 12, 11, 13, 14, 3, 6, 6, 12, 10, 4, 8, 4, 9, 12, 8, 11, 10, 11, 10, 11, 9, 10, 11, 4,
    4, 10, 10, 10, 9, 16, 13, 12, 13, 14, 12, 11, 14, 15, 7, 8, 14, 11, 16, 15, 15, 12, 15, 13, 11,
    12, 14, 13, 19, 13, 13, 12, 6, 9, 6, 9, 9, 4, 10, 11, 9, 11, 10, 6, 10, 11, 5, 5, 11, 5, 17, 11,
    11, 11, 11, 8, 8, 6, 11, 10, 15, 10, 10, 9, 7, 5, 7, 12, 4,
  ],
  detail13: [
    3, 3, 5, 9, 7, 10, 9, 3, 5, 5, 6, 8, 3, 6, 3, 4.1, 9, 4, 8, 8, 8, 8, 8, 8, 8, 8, 3, 3, 8, 8, 8,
    7, 10, 9, 9, 9, 9, 8, 8, 10, 10, 3, 8, 8, 8, 11, 10, 11, 9, 11, 8, 8, 8, 9, 9, 12, 9, 8, 8, 5,
    4.1, 5, 8, 6, 8, 7, 8, 7, 8, 7, 5, 8, 7, 3, 3, 6, 3, 11, 7, 8, 8, 8, 5, 6, 5, 7, 7, 9, 6, 6, 6,
    5, 4, 5, 8, 3,
  ],
} as const;
const MONO = { era13: 7.8, meta11: 7 } as const;

type Face = keyof typeof WIDTHS | keyof typeof MONO;
const index = new Map([...CHARS].map((c, i) => [c, i]));

const isWide = (c: string) => (c.codePointAt(0) ?? 0) >= 0x2e80;
const NO_START = new Set([
  ..."、。，．・：；？！）」』】〕〉》ーぁぃぅぇぉっゃゅょァィゥェォッャュョ々",
]);
const NO_END = new Set([..."（「『【〔〈《"]);

function charWidth(face: Face, c: string, size: number, spacing: number): number {
  if (isWide(c)) return size + spacing;
  if (face in MONO) return MONO[face as keyof typeof MONO] + spacing;
  const table = WIDTHS[face as keyof typeof WIDTHS] as readonly number[];
  return (table[index.get(c) ?? index.get("n") ?? 0] ?? size / 2) + spacing;
}

export function lineCount(
  text: string,
  face: Face,
  size: number,
  width: number,
  spacing = 0,
): number {
  const chars = [...text];
  const pieces: { w: number; hang: number }[] = [];
  let w = 0;
  let hang = 0;
  chars.forEach((c, i) => {
    const next = chars[i + 1];
    const cw = charWidth(face, c, size, spacing);
    if (c === " ") hang += cw;
    else {
      w += hang + cw;
      hang = 0;
    }
    const breakAfter =
      next !== undefined &&
      next !== " " &&
      (c === " " ||
        (c === "-" && /\p{L}/u.test(next)) ||
        ((isWide(c) || isWide(next)) && !NO_START.has(next) && !NO_END.has(c)));
    if (breakAfter || next === undefined) {
      pieces.push({ w, hang });
      w = 0;
      hang = 0;
    }
  });
  let lines = 1;
  let line = 0;
  for (const p of pieces) {
    if (line > 0 && line + p.w > width) {
      lines++;
      line = 0;
    }
    line += p.w + p.hang;
  }
  return lines;
}

export function captionHeight(item: CircuitItem, tier: Tier, locale: string): number {
  const ja = locale === "ja" || locale === "zh" || locale === "zh-yue";
  const width = CAPTION_WIDTH[tier][item.lane] * (ja ? (tier === "m" ? 0.85 : 0.92) : 1);
  const big = tier !== "m";
  const eth = item.lane === "eth";
  let h: number;
  if (item.kind === "era") {
    const size = 13;
    h = lineCount(item.title, "era13", size, width) * size * 1.1;
  } else {
    const size = eth ? (big ? 22 : 19) : big ? 28 : 23;
    const face: Face = eth ? (big ? "eth22" : "eth19") : big ? "title28" : "title23";
    h = lineCount(item.title, face, size, width, ja ? 0 : size * -0.015) * size * 1.1;
  }
  h += DATE_HEIGHT;
  if (item.future && item.meta)
    h += (item.kind === "era" ? 2 : 6) + lineCount(item.meta, "meta11", 11, width) * 16.5;
  if (item.kind !== "era" && item.text) {
    const detail = item.spec ? `${item.text} ${item.spec.label}` : item.text;
    h += 6 + lineCount(detail, "detail13", 13, width) * 20.8;
  }
  // A few pixels spare, so a font that sets wider than in Chromium on Linux does not push a
  // caption into the next.
  return Math.ceil(h) + 4;
}

export function captionHeights(
  items: readonly CircuitItem[],
  locale: string,
): Record<Tier, Record<string, number>> {
  const out = { m: {}, t: {}, d: {} } as Record<Tier, Record<string, number>>;
  for (const tier of TIERS) {
    for (const item of items) out[tier][item.id] = captionHeight(item, tier, locale);
  }
  return out;
}
