// This module imports nothing, so the island can seat the still without loading three.js.

export type Box = [number, number, number, number];

export type Room = {
  top: number;
  bottom: number;
  text: Box | null;
  extras: Box[];
  band?: Box | null;
  clear?: Box[];
};

export type SeatKind = "whole" | "part";

export type SeatRule = {
  kind: SeatKind;
  fill: [number, number];
  at: [number, number];
  bandFill: [number, number];
  bandAt: [number, number];
  shown?: [number, number];
  keep?: "crown" | "base";
  reach?: boolean;
  band: "above" | "below" | "behind";
  rest?: "base";
};

export const SEAT = {
  stops: [
    {
      kind: "whole",
      fill: [1, 1],
      at: [0.5, 0.5],
      bandFill: [1, 1],
      bandAt: [0.5, 0.5],
      band: "above",
    },
    {
      kind: "part",
      fill: [0.8, 0.48],
      at: [0.55, 0.8],
      bandFill: [0.9, 0.95],
      bandAt: [0.5, 1],
      band: "below",
    },
    {
      kind: "part",
      fill: [0.4, 0.84],
      at: [0.2, 0.5],
      bandFill: [0.5, 0.94],
      bandAt: [0.3, 0.5],
      band: "above",
    },
    {
      kind: "part",
      fill: [0.92, 0.86],
      at: [0.62, 0.45],
      bandFill: [0.94, 0.94],
      bandAt: [0.5, 0.5],
      band: "above",
    },
    {
      kind: "part",
      fill: [0.88, 0.6],
      at: [0.7, 0.36],
      bandFill: [0.9, 0.94],
      bandAt: [0.5, 0.5],
      band: "above",
    },
    {
      kind: "whole",
      fill: [1, 1],
      at: [0.5, 0.5],
      bandFill: [1, 1],
      bandAt: [0.5, 1],
      shown: [0.85, 1],
      reach: true,
      band: "behind",
      rest: "base",
    },
  ] as SeatRule[],
  gap: 0.03,
  /**
   * The room's margin from the screen's sides, a share of width. The points she is fitted from
   * miss the tips of the scales by up to 0.03.
   */
  edge: 0.04,
  margin: 0.03,
  bandGap: 0.015,
  drift: 0.035,
  minScale: 0.12,
  maxScale: 4,
  minRoom: 0.07,
  partRoom: 0.15,
  minBand: 0.16,
} as const;

export const ruleFor = (stop: number): SeatRule => SEAT.stops[stop] ?? (SEAT.stops[0] as SeatRule);

export type Free = { box: Box; side: "left" | "right" | "above" | "below" | "behind" };

function roomByBand(room: Room, band: Box, rule: SeatRule): Free | null {
  const want = rule.band;
  const gap = rule.kind === "part" ? SEAT.margin + SEAT.drift : SEAT.bandGap;
  const top = Math.max(room.top, ...room.extras.map((extra) => extra[3])) + SEAT.margin;
  const foot = room.bottom - SEAT.margin;
  const above: Free = {
    box: [SEAT.edge, top, 1 - SEAT.edge, band[1] - gap],
    side: "above",
  };
  const below: Free = {
    box: [SEAT.edge, band[3] + gap, 1 - SEAT.edge, foot],
    side: "below",
  };
  const behind: Free = { box: [SEAT.edge, top, 1 - SEAT.edge, foot], side: "behind" };
  const tall = (f: Free) => f.box[3] - f.box[1];
  if (want === "behind") return tall(behind) > 0 ? behind : null;
  const [first, second] = want === "above" ? [above, below] : [below, above];
  if (tall(first) >= SEAT.minBand) return first;
  if (tall(second) >= SEAT.minBand) return second;
  return roomBeside(room) ?? (tall(behind) > 0 ? behind : null);
}

export function roomBeside(room: Room): Free | null {
  const t = room.text;
  if (!t) return null;
  const top = room.top + SEAT.margin;
  const foot = room.bottom - SEAT.margin;
  const left: Box = [Math.max(SEAT.edge, 1 - t[2]), top, t[0] - SEAT.gap, foot];
  const right: Box = [t[2] + SEAT.gap, top, Math.min(1 - SEAT.edge, 1 - t[0]), foot];
  const side = right[2] - right[0] >= left[2] - left[0] ? "right" : "left";
  const box = side === "right" ? right : left;
  for (const e of room.extras) {
    if (e[0] >= box[2] || e[2] <= box[0] || e[1] >= box[3] || e[3] <= box[1]) continue;
    if (e[1] + e[3] < box[1] + box[3]) box[1] = Math.max(box[1], e[3] + SEAT.margin);
    else box[3] = Math.min(box[3], e[1] - SEAT.margin);
  }
  if (box[2] - box[0] < SEAT.minRoom || box[3] <= box[1]) return null;
  return { box, side };
}

export function roomFor(room: Room, rule: SeatRule): Free | null {
  if (room.band) return roomByBand(room, room.band, rule);
  return roomBeside(room);
}

export function bandRest(rule: SeatRule, room: Room, baseTop: number): number | null {
  if (rule.rest !== "base" || !room.band) return null;
  if (roomFor(room, rule)?.side !== "behind") return null;
  return baseTop - SEAT.bandGap;
}

export function seat(
  rule: SeatRule,
  her: Box,
  subject: Box | null,
  room: Room,
  sized?: number,
): { k: number; x: number; y: number; of: "her" | "subject"; most: number } | null {
  const found = roomFor(room, rule);
  if (!found) return null;
  const [l, t, r, f] = found.box;
  const roomW = r - l;
  const roomH = f - t;
  const beside = found.side === "left" || found.side === "right";
  const part = rule.kind === "part" && subject !== null && !(beside && roomW < SEAT.partRoom);
  const b = part ? (subject as Box) : her;
  const bw = b[2] - b[0];
  const bh = b[3] - b[1];
  if (!(bw > 0 && bh > 0 && roomW > 0 && roomH > 0)) return null;
  const whole = rule.kind === "whole";
  const fill: [number, number] = !part && !whole ? [1, 1] : beside ? rule.fill : rule.bandFill;
  const at: [number, number] = !part && !whole ? [0.5, 0.5] : beside ? rule.at : rule.bandAt;
  const shown = whole ? (rule.shown?.[beside ? 0 : 1] ?? 1) : 1;
  const fit = Math.min((fill[0] * roomW) / bw, (fill[1] * roomH) / (bh * shown));
  const fitted = Math.max(SEAT.minScale, Math.min(SEAT.maxScale, fit));
  const reach = whole && beside && rule.reach === true;
  const outer = found.side === "left" ? l : 1 - r;
  const most = reach
    ? Math.max(fitted, Math.min(SEAT.maxScale, roomH / (bh * shown), (1 - 2 * outer) / bw))
    : fitted;
  const k = sized === undefined ? fitted : Math.max(SEAT.minScale, Math.min(most, sized));
  const w = bw * k;
  const h = bh * k;
  const within = (to: number, size: number, from: number, end: number) =>
    size <= end - from ? Math.max(from + size / 2, Math.min(end - size / 2, to)) : (from + end) / 2;
  const anchored = found.side === "left" ? l + w / 2 : r - w / 2;
  const x = reach && w > roomW ? anchored : within(l + at[0] * roomW, w, l, r);
  const tall = rule.keep === "base" ? f - h / 2 : t + h / 2;
  const y = h <= roomH ? within(t + at[1] * roomH, h, t, f) : tall;
  return { k, x, y, of: part ? "subject" : "her", most };
}
