import { DAY_MS, isoDay } from "../lib/utc-day";
import { DAYS_KEPT } from "./block-waits";
import { type FigureDay, isRecord, readDays } from "./types";

const HOUR_MS = 3_600_000;
const KEEP_MS = 49 * HOUR_MS;
export const MIN_HOURS = 23;

export interface SampleHour {
  hour: string;
  sum: number;
  samples: number;
}

export interface MempoolTally {
  version: 1;
  hours: SampleHour[];
  days: FigureDay[];
}

export const emptyMempool = (): MempoolTally => ({ version: 1, hours: [], days: [] });

export function parseMempool(raw: unknown): MempoolTally {
  if (!isRecord(raw) || raw.version !== 1 || !Array.isArray(raw.hours)) return emptyMempool();
  const hours = raw.hours.filter(
    (h): h is SampleHour =>
      isRecord(h) &&
      typeof h.hour === "string" &&
      !Number.isNaN(Date.parse(h.hour)) &&
      typeof h.sum === "number" &&
      typeof h.samples === "number" &&
      h.samples > 0,
  );
  return { version: 1, hours, days: readDays(raw.days) };
}

const mean = (hours: readonly SampleHour[]) =>
  Math.round(hours.reduce((a, h) => a + h.sum, 0) / hours.reduce((a, h) => a + h.samples, 0));

export function addDepth(tally: MempoolTally, depth: number, now: Date): MempoolTally {
  const hour = new Date(Math.floor(now.getTime() / HOUR_MS) * HOUR_MS).toISOString();
  const hours = new Map(tally.hours.map((h) => [h.hour, h]));
  const last = hours.get(hour);
  hours.set(hour, { hour, sum: (last?.sum ?? 0) + depth, samples: (last?.samples ?? 0) + 1 });
  const kept = [...hours.values()]
    .filter((h) => Date.parse(h.hour) >= now.getTime() - KEEP_MS)
    .sort((a, b) => a.hour.localeCompare(b.hour));
  const today = isoDay(now.getTime());
  const days = new Map(tally.days);
  for (const day of new Set(kept.map((h) => h.hour.slice(0, 10)))) {
    const own = kept.filter((h) => h.hour.startsWith(day));
    if (day < today && own.length >= MIN_HOURS) days.set(day, mean(own));
  }
  return {
    version: 1,
    hours: kept,
    days: [...days].sort(([a], [b]) => a.localeCompare(b)).slice(-DAYS_KEPT),
  };
}

export function meanDepth(
  tally: MempoolTally,
  now: Date,
): { value: number; samples: number; hours: number } | undefined {
  const since = now.getTime() - DAY_MS - HOUR_MS / 2;
  const own = tally.hours.filter((h) => Date.parse(h.hour) >= since);
  if (own.length === 0) return;
  return {
    value: mean(own),
    samples: own.reduce((a, h) => a + h.samples, 0),
    hours: Math.min(24, own.length),
  };
}
