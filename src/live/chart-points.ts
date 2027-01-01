// No Node imports, since the chart island reads this too.

export { DAY_MS } from "../lib/utc-day";

import { DAY_MS } from "../lib/utc-day";

export type DayPoint = [number, number];

export function dayDeltas(points: readonly DayPoint[]): DayPoint[] {
  const out: DayPoint[] = [];
  for (let i = 1; i < points.length; i++) {
    const [t, v] = points[i] as DayPoint;
    const [before, was] = points[i - 1] as DayPoint;
    if (t - before === DAY_MS) out.push([t, v - was]);
  }
  return out;
}

/**
 * The day is counted from 1970-01-01. Packed because island props are written into the page, where
 * a list of pairs costs four times as much.
 */
export const packPoints = (points: readonly DayPoint[]): string =>
  points.map(([t, v]) => `${Math.round(t / DAY_MS)}:${v}`).join(" ");

export const unpackPoints = (text: string): DayPoint[] =>
  text
    ? text.split(" ").map((pair) => {
        const cut = pair.indexOf(":");
        return [Number(pair.slice(0, cut)) * DAY_MS, Number(pair.slice(cut + 1))];
      })
    : [];
