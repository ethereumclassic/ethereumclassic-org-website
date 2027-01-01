// A wait counts in the hour of the later block. An hour counts only when no block of it was
// missed, since a missed one could hide where a long wait was cut in two.

import { DAY_MS, isoDay } from "../lib/utc-day";
import type { Block } from "./pools";
import { type FigureDay, isRecord, readDays } from "./types";

const HOUR_MS = 3_600_000;
const KEEP_MS = 49 * HOUR_MS;
export const DAYS_KEPT = 31;
const FRESH_MS = HOUR_MS;

export interface WaitHour {
  hour: string;
  longest: number;
  whole: boolean;
}

export interface BlockWaits {
  head: number;
  headAt: string;
  hours: WaitHour[];
  days: FigureDay[];
}

const hourOf = (ms: number) => new Date(Math.floor(ms / HOUR_MS) * HOUR_MS).toISOString();

export function parseWaits(raw: unknown): BlockWaits | undefined {
  if (!isRecord(raw) || typeof raw.head !== "number" || typeof raw.headAt !== "string") return;
  if (Number.isNaN(Date.parse(raw.headAt)) || !Array.isArray(raw.hours)) return;
  const hours = raw.hours.filter(
    (h): h is WaitHour =>
      isRecord(h) &&
      typeof h.hour === "string" &&
      !Number.isNaN(Date.parse(h.hour)) &&
      typeof h.longest === "number" &&
      typeof h.whole === "boolean",
  );
  return { head: raw.head, headAt: raw.headAt, hours, days: readDays(raw.days) };
}

export function addWaits(
  before: BlockWaits | undefined,
  blocks: readonly Block[],
  now: Date,
): BlockWaits | undefined {
  const hours = new Map((before?.hours ?? []).map((h) => [h.hour, { ...h }]));
  let head = before?.head ?? 0;
  let at = before ? Date.parse(before.headAt) : undefined;
  const bucket = (hour: string, whole: boolean) => {
    const found = hours.get(hour) ?? { hour, longest: 0, whole };
    hours.set(hour, found);
    return found;
  };
  for (const block of [...blocks].sort((a, b) => a.height - b.height)) {
    if (block.height <= head) continue;
    const time = Date.parse(block.timestamp);
    if (at !== undefined && block.height === head + 1) {
      for (let h = at + HOUR_MS; hourOf(h) < hourOf(time); h += HOUR_MS) bucket(hourOf(h), true);
      const hour = bucket(hourOf(time), true);
      hour.longest = Math.max(hour.longest, (time - at) / 1000);
    } else {
      if (at !== undefined) bucket(hourOf(at), false).whole = false;
      bucket(hourOf(time), false).whole = false;
    }
    head = block.height;
    at = time;
  }
  if (at === undefined) return;
  const oldest = now.getTime() - KEEP_MS;
  const kept = [...hours.values()]
    .filter((h) => Date.parse(h.hour) >= oldest)
    .sort((a, b) => a.hour.localeCompare(b.hour));
  const days = new Map(before?.days ?? []);
  for (const day of new Set(kept.map((h) => h.hour.slice(0, 10)))) {
    if (at < Date.parse(`${day}T00:00:00Z`) + DAY_MS) continue;
    const own = kept.filter((h) => h.hour.startsWith(day));
    if (own.length === 24 && own.every((h) => h.whole))
      days.set(day, Math.max(...own.map((h) => h.longest)));
  }
  return {
    head,
    headAt: new Date(at).toISOString(),
    hours: kept,
    days: [...days].sort(([a], [b]) => a.localeCompare(b)).slice(-DAYS_KEPT),
  };
}

export function longestWait(waits: BlockWaits | undefined, now: Date): number | undefined {
  if (!waits || now.getTime() - Date.parse(waits.headAt) > FRESH_MS) return;
  const since = Math.ceil((now.getTime() - DAY_MS - HOUR_MS / 2) / HOUR_MS) * HOUR_MS;
  const byHour = new Map(waits.hours.map((h) => [h.hour, h]));
  let longest = 0;
  for (let h = since; h <= Date.parse(waits.headAt); h += HOUR_MS) {
    const hour = byHour.get(hourOf(h));
    if (!hour?.whole) return;
    longest = Math.max(longest, hour.longest);
  }
  return longest > 0 ? longest : undefined;
}

export const endedDays = (days: readonly FigureDay[], now: Date): FigureDay[] =>
  days.filter(([day]) => day < isoDay(now.getTime()));
