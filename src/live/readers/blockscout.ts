import type { LiveSource } from "../types";
import {
  DAY_MS,
  type EarlierReading,
  getJson,
  isoDay,
  num,
  type Reading,
  readings,
  record,
  type SourceReader,
} from "./http";

export const blockscout: LiveSource = {
  id: "blockscout",
  name: "Blockscout",
  url: "https://etc.blockscout.com/",
};

export function previousDayTransactions(
  chart: unknown,
  at: Date,
): { value: number; days: [string, string] } | undefined {
  const points = record(chart).chart;
  if (!Array.isArray(points)) return;
  const count = (day: string) => {
    const point = points.map(record).find((p) => p.date === day);
    if (!point || point.is_approximate === true) return;
    return num(point.value);
  };
  const end = at.getTime() - DAY_MS;
  const second = isoDay(end);
  const first = isoDay(end - DAY_MS);
  const a = count(first);
  const b = count(second);
  if (a === undefined || b === undefined) return;
  const share = (end - Date.parse(`${second}T00:00:00Z`)) / DAY_MS;
  return { value: a * (1 - share) + b * share, days: [first, second] };
}

export const blockscoutReader: SourceReader = {
  id: blockscout.id,
  async read(ctx) {
    const base = "https://etc.blockscout.com";
    const at = ctx.now ?? new Date();
    const end = at.getTime() - DAY_MS;
    // Coin supply is not read here because Blockscout's coinsupply is CoinGecko's circulating
    // supply. derive.ts computes it from the height.
    const [stats, counters, daily] = await Promise.allSettled([
      getJson(ctx, `${base}/api/v2/stats`),
      getJson(ctx, `${base}/stats-service/api/v1/counters`),
      getJson(
        ctx,
        `${base}/stats-service/api/v1/lines/newTxns?resolution=DAY&from=${isoDay(end - DAY_MS)}&to=${isoDay(end)}`,
      ),
    ]);
    const out: Reading[] = [];
    const failed: string[] = [];
    // total_blocks is left out because it trails the head by a few hundred blocks. A failed RPC
    // run keeps the last RPC height, flagged stale.
    if (stats.status === "fulfilled") {
      const s = record(stats.value);
      out.push(
        ...readings(blockscout, {
          priceUsd: s.coin_price,
          priceChange24h: s.coin_price_change_percentage,
          marketCapUsd: s.market_cap,
          transactionsTotal: s.total_transactions,
          addresses: s.total_addresses,
        }),
      );
    } else failed.push("blockscout:stats");
    if (counters.status === "fulfilled") {
      const list = record(counters.value).counters;
      const counter = (id: string) =>
        Array.isArray(list) ? list.map(record).find((c) => c.id === id)?.value : undefined;
      out.push(
        ...readings(blockscout, {
          transactions24h: counter("newTxns24h"),
          // Accounts that have sent a transaction. The address total above counts every address
          // touched, about sixty times as many.
          accounts: counter("totalAccounts"),
          blockTime: counter("averageBlockTime"),
        }),
      );
    } else failed.push("blockscout:counters");
    const earlier: EarlierReading[] = [];
    const previous =
      daily.status === "fulfilled" ? previousDayTransactions(daily.value, at) : undefined;
    if (daily.status === "rejected") failed.push("blockscout:newTxns");
    if (previous)
      earlier.push({
        key: "transactions24h",
        value: previous.value,
        at: new Date(end).toISOString(),
        source: {
          id: blockscout.id,
          name: `Blockscout daily counts for ${previous.days[0]} and ${previous.days[1]}, prorated`,
          url: `${base}/stats/newTxns`,
        },
        basis: { transactions24h: blockscout.id },
      });
    return { readings: out, failed, earlier };
  },
};
