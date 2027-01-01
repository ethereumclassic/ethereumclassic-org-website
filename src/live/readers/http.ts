import type { MempoolTally } from "../mempool";
import type { PoolTally } from "../pools";
import type { FigureDay, FigureKey, LiveDoc, LiveSource } from "../types";

export { addDays, DAY_MS, daysBetween, daysBetweenCount, isDay, isoDay } from "../../lib/utc-day";
export const DAY_S = 86_400;

export type Fetch = typeof fetch;

export interface Reading {
  key: FigureKey;
  value: number;
  source: LiveSource;
  breakdown?: Record<string, number>;
  sources?: LiveSource[];
  note?: string;
  days?: FigureDay[];
}

export interface SourceContext {
  fetch: Fetch;
  timeoutMs: number;
  now?: Date;
  previous?: Pick<LiveDoc, "generatedAt" | "failed" | "rpcs" | "pools" | "figures">;
  poolTally?: PoolTally;
  mempool?: MempoolTally;
  poolRetryMs?: number;
  coldBlocks?: number;
  random?: () => number;
}

export interface EarlierReading {
  key: FigureKey;
  value: number;
  at: string;
  source: LiveSource;
  basis: Partial<Record<FigureKey, string>>;
}

export interface ReaderResult {
  readings: Reading[];
  failed: string[];
  disagreed?: string[];
  earlier?: EarlierReading[];
  poolTally?: PoolTally;
  mempool?: MempoolTally;
  balances?: { values: Record<string, number>; source: LiveSource };
  reported?: Record<string, { value: number; source: LiveSource }>;
}

export interface SourceReader {
  id: string;
  read: (ctx: SourceContext) => Promise<ReaderResult>;
}

export async function getJson(
  ctx: SourceContext,
  url: string,
  init?: RequestInit,
): Promise<unknown> {
  const response = await ctx.fetch(url, {
    ...init,
    headers: { accept: "application/json", ...init?.headers },
    signal: AbortSignal.timeout(ctx.timeoutMs),
  });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.json();
}

export const num = (value: unknown): number | undefined => {
  const n = typeof value === "string" ? Number(value) : value;
  return typeof n === "number" && Number.isFinite(n) ? n : undefined;
};

export const record = (value: unknown): Record<string, unknown> =>
  typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};

export function readings(
  source: LiveSource,
  values: Partial<Record<FigureKey, unknown>>,
): Reading[] {
  const out: Reading[] = [];
  for (const [key, raw] of Object.entries(values)) {
    const value = num(raw);
    if (value !== undefined) out.push({ key: key as FigureKey, value, source });
  }
  return out;
}
