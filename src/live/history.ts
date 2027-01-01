// Netlify Blobs `history` store, never overwritten: day/<yyyy-mm-dd> holds one UTC day's points,
// daily/<yyyy> one mean/low/high/last/count row per series per day, meta the roll-up state.

import { type FigureDay, type FigureKey, figureKeys, isRecord, type LiveDoc } from "./types";

export type Series = string;
/** Unix seconds and the value. */
export type Point = [number, number];
export type DailyRow = [string, number, number, number, number, number];

export const HISTORY_STORE = "history";
export const META_KEY = "meta";
export const dayKey = (day: string) => `day/${day}`;
export const yearKey = (year: string) => `daily/${year}`;

export const unrecorded = new Set<FigureKey>(["daysSinceGenesis", "era", "blockReward"]);

export const recordedKeys = figureKeys.filter((k) => !unrecorded.has(k));

export const isSeries = (name: string): boolean =>
  (recordedKeys as readonly string[]).includes(name) ||
  /^pool:[a-z0-9-]+:(share|hashrate|balance)$/.test(name) ||
  /^pool:0x[0-9a-f]{40}:(share|hashrate|balance)$/.test(name);

export interface DayBlob {
  version: 1;
  day: string;
  series: Record<Series, Point[]>;
}

export interface YearBlob {
  version: 1;
  year: string;
  series: Record<Series, DailyRow[]>;
}

export interface HistoryMeta {
  version: 1;
  rolledThrough?: string;
  series: Record<Series, { first: string; last: string }>;
}

const isDay = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
const finite = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

export const dayOf = (at: Date) => at.toISOString().slice(0, 10);

export function pointsOf(doc: LiveDoc): Record<Series, Point> {
  const out: Record<Series, Point> = {};
  for (const key of recordedKeys) {
    const figure = doc.figures[key];
    if (!figure || figure.stale || figure.days) continue;
    out[key] = [Math.round(Date.parse(figure.fetchedAt) / 1000), figure.value];
  }
  const pools = doc.pools;
  if (pools && !pools.stale) {
    const at = Math.round(Date.parse(pools.fetchedAt) / 1000);
    for (const row of pools.pools) {
      const id = row.id ?? row.addresses[0];
      if (!id) continue;
      out[`pool:${id}:share`] = [at, row.share];
      if (row.hashrate !== undefined) out[`pool:${id}:hashrate`] = [at, row.hashrate];
      if (row.balance && !row.balance.stale)
        out[`pool:${id}:balance`] = [
          Math.round(Date.parse(row.balance.fetchedAt) / 1000),
          row.balance.value,
        ];
    }
  }
  return out;
}

export function daysOf(doc: LiveDoc, today: string): Record<Series, FigureDay[]> {
  const out: Record<Series, FigureDay[]> = {};
  for (const key of recordedKeys) {
    const figure = doc.figures[key];
    if (!figure?.days || figure.stale) continue;
    const days = figure.days.filter((d) => d[0] < today);
    if (days.length > 0) out[key] = days;
  }
  return out;
}

export const emptyDay = (day: string): DayBlob => ({ version: 1, day, series: {} });

export function parseDay(raw: unknown, day: string): DayBlob {
  if (!isRecord(raw) || raw.version !== 1 || raw.day !== day || !isRecord(raw.series))
    return emptyDay(day);
  const series: Record<Series, Point[]> = {};
  for (const [name, points] of Object.entries(raw.series)) {
    if (!isSeries(name) || !Array.isArray(points)) continue;
    series[name] = points.filter(
      (p): p is Point => Array.isArray(p) && p.length === 2 && finite(p[0]) && finite(p[1]),
    );
  }
  return { version: 1, day, series };
}

export function appendPoints(blob: DayBlob, points: Record<Series, Point>): DayBlob {
  const series = { ...blob.series };
  for (const [name, point] of Object.entries(points)) {
    if (dayOf(new Date(point[0] * 1000)) !== blob.day) continue;
    const list = series[name] ?? [];
    const last = list.at(-1);
    if (last && point[0] <= last[0]) continue;
    series[name] = [...list, point];
  }
  return { ...blob, series };
}

export function rollDay(blob: DayBlob): Record<Series, DailyRow> {
  const out: Record<Series, DailyRow> = {};
  for (const [name, points] of Object.entries(blob.series)) {
    if (points.length === 0) continue;
    const values = points.map((p) => p[1]);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    out[name] = [
      blob.day,
      mean,
      Math.min(...values),
      Math.max(...values),
      values.at(-1) as number,
      values.length,
    ];
  }
  return out;
}

export const emptyYear = (year: string): YearBlob => ({ version: 1, year, series: {} });

export function parseYear(raw: unknown, year: string): YearBlob {
  if (!isRecord(raw) || raw.version !== 1 || raw.year !== year || !isRecord(raw.series))
    return emptyYear(year);
  const series: Record<Series, DailyRow[]> = {};
  for (const [name, rows] of Object.entries(raw.series)) {
    if (!isSeries(name) || !Array.isArray(rows)) continue;
    series[name] = rows.filter(
      (r): r is DailyRow =>
        Array.isArray(r) && r.length === 6 && isDay(r[0]) && r.slice(1).every(finite),
    );
  }
  return { version: 1, year, series };
}

export function addDay(year: YearBlob, rows: Record<Series, DailyRow>): YearBlob {
  const series = { ...year.series };
  for (const [name, row] of Object.entries(rows)) {
    const list = series[name] ?? [];
    if (list.some((r) => r[0] === row[0])) continue;
    series[name] = [...list, row].sort((a, b) => a[0].localeCompare(b[0]));
  }
  return { ...year, series };
}

export const emptyMeta = (): HistoryMeta => ({ version: 1, series: {} });

export function parseMeta(raw: unknown): HistoryMeta {
  if (!isRecord(raw) || raw.version !== 1 || !isRecord(raw.series)) return emptyMeta();
  const series: HistoryMeta["series"] = {};
  for (const [name, span] of Object.entries(raw.series))
    if (isSeries(name) && isRecord(span) && isDay(span.first) && isDay(span.last))
      series[name] = { first: span.first, last: span.last };
  const meta: HistoryMeta = { version: 1, series };
  if (isDay(raw.rolledThrough)) meta.rolledThrough = raw.rolledThrough;
  return meta;
}

export function touchMeta(meta: HistoryMeta, day: string, names: Iterable<Series>): HistoryMeta {
  const series = { ...meta.series };
  for (const name of names) {
    const span = series[name];
    series[name] = span
      ? { first: span.first < day ? span.first : day, last: span.last > day ? span.last : day }
      : { first: day, last: day };
  }
  return { ...meta, series };
}

export function daysBetween(from: string, to: string, max = 400): string[] {
  const out: string[] = [];
  let t = Date.parse(`${from}T00:00:00Z`) + 86_400_000;
  const end = Date.parse(`${to}T00:00:00Z`);
  while (t <= end && out.length < max) {
    out.push(new Date(t).toISOString().slice(0, 10));
    t += 86_400_000;
  }
  return out;
}

export interface HistoryStore {
  get(key: string, options: { type: "json" }): Promise<unknown>;
  setJSON(key: string, value: unknown): Promise<unknown>;
}

export async function recordRun(store: HistoryStore, doc: LiveDoc, now: Date): Promise<number> {
  const today = dayOf(now);
  const points = pointsOf(doc);
  const day = parseDay(await store.get(dayKey(today), { type: "json" }), today);
  const next = appendPoints(day, points);
  await store.setJSON(dayKey(today), next);
  let meta = touchMeta(
    parseMeta(await store.get(META_KEY, { type: "json" })),
    today,
    Object.keys(points),
  );
  const yesterday = dayOf(new Date(now.getTime() - 86_400_000));
  const byDay = daysOf(doc, today);
  const start =
    meta.rolledThrough ??
    Object.entries(meta.series).reduce(
      (a, [name, s]) => (!byDay[name] && s.first < a ? s.first : a),
      today,
    );
  const from = meta.rolledThrough ?? dayOf(new Date(Date.parse(`${start}T00:00:00Z`) - 86_400_000));
  const ended = daysBetween(from, yesterday, 31);
  for (const d of ended) {
    const rows = rollDay(parseDay(await store.get(dayKey(d), { type: "json" }), d));
    const year = d.slice(0, 4);
    const blob = parseYear(await store.get(yearKey(year), { type: "json" }), year);
    if (Object.keys(rows).length > 0) await store.setJSON(yearKey(year), addDay(blob, rows));
    meta = { ...meta, rolledThrough: d };
  }
  meta = await recordDays(store, meta, byDay);
  await store.setJSON(META_KEY, meta);
  return Object.keys(next.series).length;
}

async function recordDays(
  store: HistoryStore,
  meta: HistoryMeta,
  days: Record<Series, FigureDay[]>,
): Promise<HistoryMeta> {
  const byYear = new Map<string, Record<Series, DailyRow[]>>();
  let next = meta;
  for (const [name, list] of Object.entries(days)) {
    const last = meta.series[name]?.last;
    const fresh = list.filter((d) => !last || d[0] > last);
    for (const [day, v] of fresh) {
      const rows = byYear.get(day.slice(0, 4)) ?? {};
      rows[name] = [...(rows[name] ?? []), [day, v, v, v, v, 1]];
      byYear.set(day.slice(0, 4), rows);
      next = touchMeta(next, day, [name]);
    }
  }
  for (const [year, rows] of byYear) {
    let blob = parseYear(await store.get(yearKey(year), { type: "json" }), year);
    for (const [name, list] of Object.entries(rows))
      for (const row of list) blob = addDay(blob, { [name]: row });
    await store.setJSON(yearKey(year), blob);
  }
  return next;
}

export const ranges = ["1d", "7d", "all"] as const;
export type Range = (typeof ranges)[number];

export interface HistoryAnswer {
  series: Series;
  range: Range;
  points?: Point[];
  daily?: DailyRow[];
}

export async function readHistory(
  store: HistoryStore,
  series: Series,
  range: Range,
  now: Date,
): Promise<HistoryAnswer> {
  if (range === "all") {
    const meta = parseMeta(await store.get(META_KEY, { type: "json" }));
    const span = meta.series[series];
    if (!span) return { series, range, daily: [] };
    const years: string[] = [];
    for (let y = Number(span.first.slice(0, 4)); y <= Number(span.last.slice(0, 4)); y++)
      years.push(String(y));
    const blobs = await Promise.all(
      years.map(async (y) => parseYear(await store.get(yearKey(y), { type: "json" }), y)),
    );
    return { series, range, daily: blobs.flatMap((b) => b.series[series] ?? []) };
  }
  const days = range === "1d" ? 2 : 8;
  const today = dayOf(now);
  const list = daysBetween(dayOf(new Date(now.getTime() - days * 86_400_000)), today);
  const blobs = await Promise.all(
    list.map(async (d) => parseDay(await store.get(dayKey(d), { type: "json" }), d)),
  );
  const since = now.getTime() / 1000 - (range === "1d" ? 86_400 : 7 * 86_400);
  const points = blobs.flatMap((b) => b.series[series] ?? []).filter((p) => p[0] >= since);
  return { series, range, points };
}
