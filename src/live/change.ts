import type { EarlierReading } from "./readers/http";
import {
  type FigureKey,
  isRecord,
  type LiveChange,
  type LiveFigure,
  type LiveFigures,
  type LiveSource,
} from "./types";

export const historyKeys = [
  "hashrate",
  "difficulty",
  "blockTime",
  "blockFullness",
  "transactions24h",
  "nodes",
  "marketCapUsd",
] as const satisfies readonly FigureKey[];

export type HistoryKey = (typeof historyKeys)[number];

export const HOUR_MS = 3_600_000;
export const DAY_MS = 24 * HOUR_MS;
export const SAMPLE_EVERY_MS = 55 * 60_000;
export const KEEP_MS = 25 * HOUR_MS;
export const MATCH_WINDOW_MS = 45 * 60_000;
export const FLAT_PCT = 0.05;

export const historySource: LiveSource = {
  id: "history",
  name: "Hourly samples of /live.json",
  url: "/live.json",
};

export interface Sample {
  at: string;
  values: Partial<Record<HistoryKey, number>>;
  /**
   * Older samples have no node breakdown, which only costs those changes, so the history stays at
   * version 1.
   */
  nodes?: Record<string, number>;
}

export interface History {
  version: 1;
  samples: Sample[];
}

export const emptyHistory = (): History => ({ version: 1, samples: [] });

function readCounts(raw: unknown): Record<string, number> | undefined {
  if (!isRecord(raw)) return;
  const entries = Object.entries(raw).filter(
    (e): e is [string, number] => typeof e[1] === "number" && Number.isFinite(e[1]),
  );
  return entries.length > 0 ? Object.fromEntries(entries) : undefined;
}

export function parseHistory(raw: unknown): History {
  if (!isRecord(raw) || raw.version !== 1 || !Array.isArray(raw.samples)) return emptyHistory();
  const samples: Sample[] = [];
  for (const sample of raw.samples) {
    if (!isRecord(sample) || typeof sample.at !== "string" || Number.isNaN(Date.parse(sample.at)))
      continue;
    if (!isRecord(sample.values)) continue;
    const values: Sample["values"] = {};
    for (const key of historyKeys) {
      const value = sample.values[key];
      if (typeof value === "number" && Number.isFinite(value)) values[key] = value;
    }
    const nodes = readCounts(sample.nodes);
    samples.push(nodes ? { at: sample.at, values, nodes } : { at: sample.at, values });
  }
  samples.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  return { version: 1, samples };
}

export function addSample(history: History, figures: LiveFigures, now: Date): History {
  const t = now.getTime();
  const samples = history.samples.filter((s) => {
    const at = Date.parse(s.at);
    return at > t - KEEP_MS && at <= t;
  });
  const last = samples.at(-1);
  if (last && t - Date.parse(last.at) < SAMPLE_EVERY_MS) return { version: 1, samples };
  const values: Sample["values"] = {};
  for (const key of historyKeys) {
    const figure = figures[key];
    if (figure && !figure.stale) values[key] = figure.value;
  }
  const nodes = figures.nodes;
  const breakdown = nodes && !nodes.stale ? readCounts(nodes.breakdown) : undefined;
  if (Object.keys(values).length > 0)
    samples.push(
      breakdown
        ? { at: now.toISOString(), values, nodes: breakdown }
        : { at: now.toISOString(), values },
    );
  return { version: 1, samples };
}

export const nearestSample = (history: History, key: HistoryKey, target: number) =>
  nearestBy(history, (sample) => sample.values[key], target);

export function nearestBy(
  history: History,
  pick: (sample: Sample) => number | undefined,
  target: number,
) {
  let best: { at: number; value: number } | undefined;
  for (const sample of history.samples) {
    const value = pick(sample);
    if (value === undefined) continue;
    const at = Date.parse(sample.at);
    if (!best || Math.abs(at - target) < Math.abs(best.at - target)) best = { at, value };
  }
  return best && Math.abs(best.at - target) <= MATCH_WINDOW_MS ? best : undefined;
}

export function delta(
  now: number,
  earlier: number,
  from: string,
  source: LiveSource,
): LiveChange | undefined {
  if (!Number.isFinite(now) || !Number.isFinite(earlier) || earlier === 0) return;
  const abs = now - earlier;
  return { abs, pct: (abs / Math.abs(earlier)) * 100, period: "24h", from, source };
}

export function historyChanges(figures: LiveFigures, history: History): LiveFigures {
  const out: LiveFigures = { ...figures };
  for (const key of historyKeys) {
    const figure = figures[key];
    if (!figure || figure.stale) continue;
    const earlier = nearestSample(history, key, Date.parse(figure.fetchedAt) - DAY_MS);
    if (!earlier) continue;
    const change = delta(
      figure.value,
      earlier.value,
      new Date(earlier.at).toISOString(),
      historySource,
    );
    if (change) out[key] = { ...figure, change };
  }
  const nodes = clientChanges(out.nodes, history);
  if (nodes) out.nodes = nodes;
  return out;
}

export function clientChanges(
  figure: LiveFigure | undefined,
  history: History,
): LiveFigure | undefined {
  if (!figure?.breakdown || figure.stale) return;
  const target = Date.parse(figure.fetchedAt) - DAY_MS;
  const changes: Record<string, LiveChange> = {};
  for (const [client, count] of Object.entries(figure.breakdown)) {
    const earlier = nearestBy(
      history,
      (s) => (s.nodes ? (s.nodes[client] ?? 0) : undefined),
      target,
    );
    if (!earlier) continue;
    const change = delta(count, earlier.value, new Date(earlier.at).toISOString(), historySource);
    if (change) changes[client] = change;
  }
  return Object.keys(changes).length > 0 ? { ...figure, breakdownChange: changes } : undefined;
}

export function earlierChanges(figures: LiveFigures, earlier: EarlierReading[]): LiveFigures {
  const out: LiveFigures = { ...figures };
  for (const e of earlier) {
    const figure = out[e.key];
    if (!figure || figure.stale || figure.change) continue;
    const basis = Object.entries(e.basis) as [FigureKey, string][];
    if (
      !basis.every(
        ([key, id]) => figures[key] && !figures[key]?.stale && figures[key]?.source.id === id,
      )
    )
      continue;
    const change = delta(figure.value, e.value, e.at, e.source);
    if (change) out[e.key] = { ...figure, change };
  }
  return out;
}

/**
 * Only when both are fresh and from the same source, so a CoinGecko price is never paired with a
 * Blockscout percentage.
 */
export function priceChange(figures: LiveFigures): LiveFigures {
  const { priceUsd: price, priceChange24h: pct } = figures;
  if (!price || !pct || price.stale || pct.stale || price.source.id !== pct.source.id)
    return figures;
  const earlier = price.value / (1 + pct.value / 100);
  const from = new Date(Date.parse(pct.fetchedAt) - DAY_MS).toISOString();
  const change = delta(price.value, earlier, from, pct.source);
  return change
    ? { ...figures, priceUsd: { ...price, change: { ...change, pct: pct.value } } }
    : figures;
}

export type Trend = "up" | "down" | "flat";

export const trendOf = (change: LiveChange): Trend =>
  Math.abs(change.pct) < FLAT_PCT ? "flat" : change.pct > 0 ? "up" : "down";

export const SHOW_MAX_AGE_MS = 2 * HOUR_MS;

const fresh = (figure: LiveFigure, now: number) => {
  const age = now - Date.parse(figure.fetchedAt);
  return !figure.stale && age >= -HOUR_MS && age <= SHOW_MAX_AGE_MS;
};

export function shownChange(figure: LiveFigure, now: number): LiveChange | undefined {
  return figure.change && fresh(figure, now) ? figure.change : undefined;
}

export function shownEntryChange(
  figure: LiveFigure,
  entry: string,
  now: number,
): LiveChange | undefined {
  const change = figure.breakdownChange?.[entry];
  return change && fresh(figure, now) ? change : undefined;
}
