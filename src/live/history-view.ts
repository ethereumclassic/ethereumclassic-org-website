import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { contentRoot } from "../content-root";
import type { PagesUi } from "../i18n/ui-pages";
import { DAY_MS, dayDeltas, packPoints } from "./chart-points";
import { recordedKeys } from "./history";
import type { FigureKey } from "./types";

export type HistoryFormat =
  | "count"
  | "si-hash"
  | "si"
  | "percent"
  | "usd"
  | "seconds"
  | "etc"
  | "days"
  | "gwei";

export const historyFormats: Partial<Record<FigureKey, HistoryFormat>> = {
  priceUsd: "usd",
  priceChange24h: "percent",
  marketCapUsd: "usd",
  height: "count",
  difficulty: "si",
  totalDifficulty: "si",
  blockTime: "seconds",
  blockTimeMax: "seconds",
  gasPrice: "gwei",
  blockFullness: "percent",
  hashrate: "si-hash",
  blocksToNextEra: "count",
  daysToNextEra: "days",
  supply: "etc",
  supplyCapShare: "percent",
  workShareOfEthFreeze: "percent",
  transactions24h: "count",
  transactionsTotal: "count",
  addresses: "count",
  accounts: "count",
  pendingTransactions: "count",
};

export const chartsPath = "/stats/charts/";

const chartOf: Partial<Record<FigureKey, string>> = { height: "blocksPerDay" };

export const chartAnchor = (id: string) => chartOf[id as FigureKey] ?? id;

export type HistoryStat = "last" | "mean" | "low" | "high";

export type BackfillSeries =
  | "averageGasPrice"
  | "averageGasUsed"
  | "averageGasLimit"
  | "averageBlockSize"
  | "transactionFees"
  | "averageTransactionFee"
  | "activeAddresses";

type HistoryUi = PagesUi["stats"]["history"];
export type ChartId = keyof HistoryUi["titles"];
export type GroupId = keyof HistoryUi["groups"];

export interface ChartSpec {
  id: ChartId;
  series: FigureKey | BackfillSeries;
  file?: string;
  backfillOnly?: true;
  format: HistoryFormat;
  stat?: HistoryStat;
  liveOnly?: true;
  delta?: true;
  daily?: true;
}

export interface ChartGroup {
  id: GroupId;
  charts: ChartSpec[];
}

const figure = (series: FigureKey & ChartId): ChartSpec => ({
  id: series,
  series,
  format: historyFormats[series] ?? "count",
});

const past = (series: BackfillSeries, format: HistoryFormat): ChartSpec => ({
  id: series,
  series,
  format,
  backfillOnly: true,
  daily: true,
});

export const chartGroups: readonly ChartGroup[] = [
  {
    id: "market",
    charts: [figure("priceUsd"), figure("priceChange24h"), figure("marketCapUsd")],
  },
  {
    id: "mining",
    charts: [
      figure("hashrate"),
      figure("difficulty"),
      figure("totalDifficulty"),
      figure("workShareOfEthFreeze"),
    ],
  },
  {
    id: "blocks",
    charts: [
      {
        id: "blocksPerDay",
        series: "height",
        format: "count",
        delta: true,
      },
      figure("blockTime"),
      {
        ...figure("blockTimeMax"),
        daily: true,
      },
      {
        id: "blockTimeHigh",
        series: "blockTime",
        format: "seconds",
        stat: "high",
        file: "blockTimeHigh",
      },
      figure("blockFullness"),
      figure("gasPrice"),
      past("averageGasPrice", "gwei"),
      past("averageGasUsed", "si"),
      past("averageGasLimit", "si"),
      past("averageBlockSize", "count"),
    ],
  },
  {
    id: "fees",
    charts: [past("transactionFees", "etc"), past("averageTransactionFee", "etc")],
  },
  {
    id: "issuance",
    charts: [
      figure("supply"),
      figure("supplyCapShare"),
      figure("blocksToNextEra"),
      figure("daysToNextEra"),
    ],
  },
  {
    id: "activity",
    charts: [
      figure("transactions24h"),
      figure("transactionsTotal"),
      {
        ...figure("accounts"),
      },
      {
        id: "accountsPerDay",
        series: "accounts",
        format: "count",
        delta: true,
      },
      {
        ...figure("addresses"),
        liveOnly: true,
      },
      past("activeAddresses", "count"),
      {
        ...figure("pendingTransactions"),
        daily: true,
      },
    ],
  },
];

const nodeGroup: ChartGroup = { id: "node-counts", charts: [] };

export const chartSpecs: readonly ChartSpec[] = chartGroups.flatMap((g) => g.charts);

export const historyKeys = (recordedKeys as readonly FigureKey[]).filter((key) =>
  chartSpecs.some((spec) => spec.id === chartAnchor(key)),
);

export const historyHref = (key: FigureKey) =>
  historyKeys.includes(key)
    ? `${chartsPath}#${chartAnchor(key)}`
    : `/stats/network/#${groupOf[key] ?? "live"}`;

export interface BackfillFile {
  series: string;
  sources: { name: string; url: string }[];
  note: string;
  updated: string;
  days: [string, number][];
}

export async function readBackfill(series: string): Promise<BackfillFile | undefined> {
  try {
    const raw = JSON.parse(
      await readFile(join(contentRoot(), "data", "history", `${series}.json`), "utf8"),
    ) as BackfillFile;
    return Array.isArray(raw.days) ? raw : undefined;
  } catch {
    return undefined;
  }
}

export const backfillPoints = (file: BackfillFile | undefined): [number, number][] =>
  (file?.days ?? []).map(([day, v]) => [Date.parse(`${day}T00:00:00Z`) + DAY_MS, v]);

export function chartPoints(spec: ChartSpec, file: BackfillFile | undefined): [number, number][] {
  if (spec.liveOnly) return [];
  const points = backfillPoints(file);
  return spec.delta ? dayDeltas(points) : points;
}

export interface FigureGroup {
  id: GroupId;
  keys: FigureKey[];
}

const groupOf: Partial<Record<FigureKey, string>> = {
  height: "blocks",
  daysSinceGenesis: "blocks",
  era: "issuance",
  blockReward: "issuance",
  nodes: "node-counts",
  nodeCountries: "node-counts",
  nodeVersions: "node-counts",
};

export function figureGroups(keys: readonly FigureKey[]): FigureGroup[] {
  const left = new Set(keys);
  const take = (key: FigureKey) => left.delete(key);
  return [...chartGroups, nodeGroup]
    .map((group) => {
      const charted = group.charts
        .filter((spec) => spec.id === spec.series)
        .map((spec) => spec.series as FigureKey);
      const extra = keys.filter((key) => groupOf[key] === group.id);
      return { id: group.id, keys: [...extra, ...charted].filter(take) };
    })
    .filter((group) => group.keys.length > 0);
}

export const sparkKinds: Partial<Record<FigureKey, "value" | "growth">> = {
  priceUsd: "value",
  priceChange24h: "value",
  marketCapUsd: "value",
  hashrate: "value",
  difficulty: "value",
  totalDifficulty: "growth",
  height: "growth",
  blockTime: "value",
  blockTimeMax: "value",
  blockFullness: "value",
  transactions24h: "value",
  transactionsTotal: "growth",
  accounts: "growth",
  pendingTransactions: "value",
};

const noChange: ReadonlySet<FigureKey> = new Set(["priceChange24h"]);

export const SPARK_DAYS = 90;
const SPARK_MIN_POINTS = 8;

export interface FigureSparks {
  lines: Partial<Record<FigureKey, string>>;
  changes: Partial<Record<FigureKey, number>>;
}

export function sparkPoints(points: readonly [number, number][], days = SPARK_DAYS) {
  const last = points.at(-1);
  if (!last) return [];
  const from = last[0] - days * DAY_MS;
  return points
    .filter(([t]) => t > from)
    .map(([t, v]): [number, number] => [t, Number(v.toPrecision(4))]);
}

export async function figureSparks(keys: readonly FigureKey[]): Promise<FigureSparks> {
  const out: FigureSparks = { lines: {}, changes: {} };
  await Promise.all(
    keys.map(async (key) => {
      const kind = sparkKinds[key];
      if (!kind) return;
      const all = backfillPoints(await readBackfill(key));
      const points = sparkPoints(kind === "growth" ? dayDeltas(all) : all);
      if (points.length < SPARK_MIN_POINTS) return;
      out.lines[key] = packPoints(points);
      const first = (points[0] as [number, number])[1];
      const last = (points.at(-1) as [number, number])[1];
      if (kind === "value" && !noChange.has(key) && first > 0) out.changes[key] = last / first - 1;
    }),
  );
  return out;
}
