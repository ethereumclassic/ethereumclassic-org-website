import type { CircuitData, CircuitItem } from "./circuit-data";
import { CAPTION_WIDTH, type Tier } from "./circuit-text";
import { monthsOf } from "./circuit-time";

export type Geo = {
  W: number;
  mobile: boolean;
  top: number;
  xE: number;
  xH: number;
  etcL: [number, number];
  ethL: [number, number];
  hr?: [number, number];
};

const HR_WIDTH = 130;
const HR_GAP = 24;
const LANE_CLEAR = 42;
export const LANE_GAP = 18;
const HR_ZERO = 1 / 3;
const SINGLE_WIDTH = { m: 328, t: 680 } as const;

export function geometry(tier: Tier, lanes: number): Geo {
  if (tier !== "d") {
    const W = SINGLE_WIDTH[tier];
    return { W, mobile: true, top: 40, xE: 22, xH: 76, etcL: [92, W - 4], ethL: [92, W - 4] };
  }
  const etcW = CAPTION_WIDTH.d.etc;
  const xE = etcW + 44;
  const xH = xE + HR_GAP + HR_WIDTH + LANE_CLEAR + Math.max(0, lanes - 1) * LANE_GAP + 30;
  const W = xH + 40 + CAPTION_WIDTH.d.eth;
  return {
    W,
    mobile: false,
    top: 70,
    xE,
    xH,
    etcL: [0, etcW],
    ethL: [xH + 40, W],
    hr: [xE + HR_GAP + Math.round(HR_WIDTH * HR_ZERO), xE + HR_GAP + HR_WIDTH],
  };
}

export type Placed = { e: CircuitItem; y: number; ly: number };
export type Layout = {
  placed: Placed[];
  future: Placed[];
  yOf: Record<string, number>;
  yAt: (t: number) => number;
  tAt: (y: number) => number;
  yEnd: number;
};

export type Board = { g: Geo; lay: Layout; H: number };

export const branchLen = (depth: number, mobile: boolean) => {
  const w = (14 + 0.9 * Math.sqrt(depth)) * (mobile ? 0.35 : 1);
  return { w, run: 18 + w * 0.6 };
};

export const raceLen = (mobile: boolean) => (mobile ? 90 : 140);

export const pryRun = (mobile: boolean): [number, number] => (mobile ? [24, 50] : [30, 70]);

const HEAD_CAPTION = { d: 57, one: 68 } as const;

export function place(
  g: Geo,
  items: CircuitItem[],
  heights: Record<string, number>,
  tEnd: number,
  splitId: string,
): Layout {
  const all = items.filter((i) => !i.future);
  const gap = g.mobile ? 28 : 34;
  const step = g.mobile ? 20 : 24;
  const soft = g.mobile ? 5 : 7;
  const j = g.mobile ? 26 : 46;
  const bottom: Record<string, number> = { etc: -Infinity, eth: -Infinity, one: -Infinity };
  const placed: Placed[] = [];
  const yOf: Record<string, number> = {};
  const t0 = all[0] ? monthsOf(all[0].date) : 0;
  let lastY = g.top - step;
  let lastT = t0;
  for (const e of all) {
    const t = monthsOf(e.date);
    const col = g.mobile ? "one" : e.lane;
    let y = Math.max(lastY + step, lastY + (t - lastT) * soft, (bottom[col] ?? 0) + gap + 14);
    const split = placed.find((p) => p.e.lane === "etc" && p.e.id === splitId);
    if (e.lane === "eth" && split && !placed.some((p) => p.e.lane === "eth")) {
      y = Math.max(y, split.y + 2 * j + 12);
    }
    if (placed.length === 0) y = g.top;
    const h = Math.max(
      heights[e.id] ?? 64,
      e.reorgDepth ? branchLen(e.reorgDepth, g.mobile).run + 8 : 0,
    );
    placed.push({ e, y, ly: y - 14 });
    yOf[e.id] = y;
    bottom[col] = y - 14 + h;
    lastY = y;
    lastT = t;
  }
  const yEnd = Math.max(lastY + (tEnd - lastT) * soft, ...Object.values(bottom)) + 56;
  const knots: [number, number][] = [];
  for (const p of placed) {
    const t = monthsOf(p.e.date);
    const k = knots[knots.length - 1];
    if (k && Math.abs(k[0] - t) < 1e-6) k[1] = Math.max(k[1], p.y);
    else knots.push([t, p.y]);
  }
  knots.push([tEnd, yEnd]);
  const yAt = (t: number) => {
    const first = knots[0];
    if (!first || t <= first[0]) return first?.[1] ?? 0;
    for (let i = 1; i < knots.length; i++) {
      const [ta, ya] = knots[i - 1] as [number, number];
      const [tb, yb] = knots[i] as [number, number];
      if (t <= tb) return ya + ((t - ta) / Math.max(1e-6, tb - ta)) * (yb - ya);
    }
    return yEnd;
  };
  const tAt = (y: number) => {
    const first = knots[0];
    if (!first || y <= first[1]) return first?.[0] ?? 0;
    for (let i = 1; i < knots.length; i++) {
      const [ta, ya] = knots[i - 1] as [number, number];
      const [tb, yb] = knots[i] as [number, number];
      if (y <= yb) return ta + ((y - ya) / Math.max(1e-6, yb - ya)) * (tb - ta);
    }
    return tEnd;
  };
  const future: Placed[] = [];
  const foot: Record<string, number> = {
    eth: yEnd,
    etc: yEnd + HEAD_CAPTION.d,
    one: yEnd + HEAD_CAPTION.one,
  };
  let fy = yEnd;
  for (const e of items.filter((i) => i.future)) {
    const col = g.mobile ? "one" : e.lane;
    fy = Math.max(fy + step, (foot[col] ?? yEnd) + gap + 14);
    foot[col] = fy - 14 + (heights[e.id] ?? 48);
    future.push({ e, y: fy, ly: fy - 14 });
    yOf[e.id] = fy;
  }
  return { placed, future, yOf, yAt, tAt, yEnd };
}

export function patchLanes(patches: CircuitData["patches"], items: CircuitItem[]): number[] {
  const date = (id: string) => monthsOf(items.find((i) => i.id === id)?.date ?? "2015-07-01");
  const span = patches.map((p) => [date(p.from), date(p.to)] as const);
  const lane: number[] = [];
  patches.forEach((_, i) => {
    const active = lane
      .map((l, k) => ((span[k]?.[1] ?? 0) > (span[i]?.[0] ?? 0) ? l : -1))
      .filter((l) => l >= 0);
    lane.push(active.length ? Math.max(...active) + 1 : 0);
  });
  return lane;
}
