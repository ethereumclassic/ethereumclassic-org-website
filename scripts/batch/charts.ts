import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { DAY_MS, isoDay } from "../../src/lib/utc-day";
import type { DailyRow } from "../../src/live/history";
import { type BackfillFile, type BackfillSeries, chartSpecs } from "../../src/live/history-view";
import { headerNodes } from "../../src/live/readers/headers";
import { liveSite } from "../lib/live-site";
import { type BatchContext, writeIfChanged } from "./context";

type Day = [string, number];

/** How long a day that Blockscout has not counted whole is asked for again. */
const daysBack = 30;
/** Days without a new value before a series is reported. */
const daysLate = 3;
/** A day's last block is final only with this many blocks on top of it. */
const settled = 500;

const round = (digits: number) => (v: number) => Number(v.toFixed(digits));

const blockscoutLines: Record<BackfillSeries, { id: string; shape: (v: number) => number }> = {
  averageGasPrice: { id: "averageGasPrice", shape: round(4) },
  averageTransactionFee: { id: "averageTxnFee", shape: round(10) },
  transactionFees: { id: "txnsFee", shape: round(8) },
  averageBlockSize: { id: "averageBlockSize", shape: Math.round },
  averageGasLimit: { id: "averageGasLimit", shape: Math.round },
  averageGasUsed: { id: "averageGasUsed", shape: Math.round },
  activeAddresses: { id: "activeAccounts", shape: Math.round },
};
const perTransaction: readonly string[] = ["averageGasPrice", "averageTransactionFee"];

const startOf = (day: string) => Date.parse(`${day}T00:00:00Z`);
const dayAfter = (day: string) => isoDay(startOf(day) + DAY_MS);
const dayBefore = (day: string) => isoDay(startOf(day) - DAY_MS);

const pathOf = (ctx: BatchContext, series: string) =>
  join(ctx.content, "data", "history", `${series}.json`);

async function read(ctx: BatchContext, series: string): Promise<BackfillFile | undefined> {
  const text = await readFile(pathOf(ctx, series), "utf8").catch(() => undefined);
  return text === undefined ? undefined : (JSON.parse(text) as BackfillFile);
}

/** One day a line, so git shows a run as the days it added. */
export function historyText(file: BackfillFile): string {
  const { days, ...head } = file;
  const fields = Object.entries(head).map(
    ([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`,
  );
  const lines = days.map((d) => `    ${JSON.stringify(d)}`).join(",\n");
  return `{\n${fields.join("\n")}\n  "days": [\n${lines}\n  ]\n}\n`;
}

/** The days of a file after it took `fresh`, the newer value winning. */
async function add(ctx: BatchContext, file: BackfillFile, fresh: readonly Day[]): Promise<Day[]> {
  const days = new Map(file.days);
  for (const [day, value] of fresh) if (Number.isFinite(value)) days.set(day, value);
  const next = [...days].sort((a, b) => a[0].localeCompare(b[0]));
  if (JSON.stringify(next) !== JSON.stringify(file.days)) {
    const text = historyText({ ...file, updated: ctx.now.toISOString(), days: next });
    await writeIfChanged(pathOf(ctx, file.series), text);
  }
  return next;
}

type Header = { number: string; timestamp: string };

async function timesAt(ctx: BatchContext, url: string, heights: number[]): Promise<number[]> {
  const answers = await ctx.http.ask<{ id: number; result?: Header }[]>(
    url,
    heights.map((h, id) => ({
      jsonrpc: "2.0",
      id,
      method: "eth_getBlockByNumber",
      params: [`0x${h.toString(16)}`, false],
    })),
  );
  const byId = new Map(Array.isArray(answers) ? answers.map((a) => [a.id, a.result]) : []);
  return heights.map((h, id) => {
    const header = byId.get(id);
    if (!header || Number(header.number) !== h) throw new Error(`${url} gave no block ${h}`);
    return Number(header.timestamp);
  });
}

/** The last block of each ended day after the last one on record. */
async function dayEnds(ctx: BatchContext, url: string, last: Day, to: string): Promise<Day[]> {
  const [head] = await ctx.http.ask<{ result?: string }[]>(url, [
    { jsonrpc: "2.0", id: 0, method: "eth_blockNumber", params: [] },
  ]);
  const top = Number(head?.result) - settled;
  if (!Number.isFinite(top)) throw new Error(`${url} gave no head`);
  const [topTime = 0] = await timesAt(ctx, url, [top]);
  const out: Day[] = [];
  let low = last[1];
  for (let day = dayAfter(last[0]); day <= to; day = dayAfter(day)) {
    const until = (startOf(day) + DAY_MS) / 1000;
    if (topTime < until) break;
    let high = top;
    while (high - low > 1) {
      const step = Math.ceil((high - low) / 21);
      const heights: number[] = [];
      for (let h = low + step; h < high; h += step) heights.push(h);
      const times = await timesAt(ctx, url, heights);
      const after = times.findIndex((t) => t >= until);
      if (after >= 0) high = heights[after] as number;
      const before = after < 0 ? heights.at(-1) : heights[after - 1];
      if (before !== undefined) low = before;
    }
    out.push([day, low]);
  }
  return out;
}

async function heights(ctx: BatchContext, file: BackfillFile, to: string): Promise<Day[]> {
  const last = file.days.at(-1);
  if (!last || last[0] >= to) return file.days;
  const problems: string[] = [];
  for (const { url } of [...headerNodes].reverse()) {
    try {
      const found = await dayEnds(ctx, url, last, to);
      const named = file.sources.some((s) => s.url === url);
      const sources = named ? file.sources : [...file.sources, { name: new URL(url).host, url }];
      return await add(ctx, found.length ? { ...file, sources } : file, found);
    } catch (error) {
      problems.push((error as Error).message);
    }
  }
  ctx.report.failed.push(`charts: no node gave the day's last block (${problems.join(", ")})`);
  return file.days;
}

async function blockscoutLine(ctx: BatchContext, id: string, from: string, to: string) {
  const body = await ctx.http.json<{ chart?: { date: string; value: string }[] }>(
    `https://etc.blockscout.com/stats-service/api/v1/lines/${id}?resolution=DAY&from=${from}&to=${to}`,
  );
  return (body.chart ?? []).map((p): Day => [p.date, Number(p.value)]);
}

/** Days whose blocks Blockscout counted in full, with the transactions of each. */
async function wholeDays(ctx: BatchContext, ends: Map<string, number>, from: string, to: string) {
  const [blocks, txns] = await Promise.all([
    blockscoutLine(ctx, "newBlocks", from, to),
    blockscoutLine(ctx, "newTxns", from, to),
  ]);
  const sent = new Map(txns);
  const whole = new Map<string, number>();
  for (const [day, count] of blocks) {
    const end = ends.get(day);
    const start = ends.get(dayBefore(day));
    if (end !== undefined && start !== undefined && end - start === count)
      whole.set(day, sent.get(day) ?? 0);
  }
  return whole;
}

export async function runCharts(ctx: BatchContext): Promise<string> {
  const to = isoDay(ctx.now.getTime() - DAY_MS);
  const heightFile = await read(ctx, "height");
  if (!heightFile) return "charts: skipped, there is no history to add to";

  const newest = new Map<string, string | undefined>();
  const grew: string[] = [];
  const problems = new Map<string, string[]>();
  const update = async (series: string, fresh: (file: BackfillFile) => Promise<Day[]>) => {
    const file = await read(ctx, series);
    if (!file) return;
    let days = file.days as Day[];
    try {
      days = await add(ctx, file, await fresh(file));
      if (days.length > file.days.length) grew.push(series);
    } catch (error) {
      const { message } = error as Error;
      problems.set(message, [...(problems.get(message) ?? []), series]);
    }
    newest.set(series, days.at(-1)?.[0]);
  };

  const ends = await heights(ctx, heightFile, to);
  newest.set("height", ends.at(-1)?.[0]);
  if (ends.length > heightFile.days.length) grew.push("height");

  const from = isoDay(startOf(to) - (daysBack - 1) * DAY_MS);
  const whole = wholeDays(ctx, new Map(ends), from, to);
  // Every line awaits it later, and a failure before then would end the run.
  whole.catch(() => {});
  const fromBlockscout = Object.entries(blockscoutLines).map(([series, { id, shape }]) =>
    update(series, async () => {
      const counted = await whole;
      const line = await blockscoutLine(ctx, id, from, to);
      return line.flatMap(([day, v]): Day[] => {
        const sent = counted.get(day);
        if (sent === undefined || (sent === 0 && perTransaction.includes(series))) return [];
        return [[day, shape(v)]];
      });
    }),
  );

  const recorded = new Map(
    chartSpecs
      .filter((spec) => !spec.backfillOnly && !spec.liveOnly && spec.series !== "height")
      .map((spec) => [spec.file ?? spec.series, spec]),
  );
  const fromLive = [...recorded].map(([name, spec]) =>
    update(name, async (file) => {
      const held = new Set(file.days.map(([day]) => day));
      const { daily } = await ctx.http.json<{ daily?: DailyRow[] }>(
        `${liveSite}/live-history.json?series=${spec.series}&range=all`,
      );
      return (daily ?? [])
        .filter(([day]) => day <= to && !held.has(day))
        .map(
          (row): Day => [row[0], Number((spec.stat === "high" ? row[3] : row[4]).toPrecision(13))],
        );
    }),
  );
  await Promise.all([...fromBlockscout, ...fromLive]);

  for (const [message, series] of problems)
    ctx.report.failed.push(`charts: ${message}, for ${series.sort().join(", ")}`);

  const late = isoDay(startOf(to) - daysLate * DAY_MS);
  const stopped = [...newest].filter(([, day]) => !day || day < late);
  if (stopped.length)
    ctx.report.failed.push(
      `charts: no new day for ${stopped.map(([name, day]) => `${name} since ${day}`).join(", ")}`,
    );
  return `charts: ${grew.length ? `${grew.length} series moved on, to ${to}` : "nothing new"}`;
}
