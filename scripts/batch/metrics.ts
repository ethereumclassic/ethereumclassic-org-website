import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { collect } from "../../src/live/collect";
import type { LiveDoc } from "../../src/live/types";
import { metricsObject } from "../../src/schemas/records";
import { type BatchContext, repoPath, today, writeIfChanged } from "./context";

export interface MetricsOptions {
  collect?: () => Promise<LiveDoc>;
}

export async function runMetrics(ctx: BatchContext, options: MetricsOptions = {}): Promise<string> {
  const day = today(ctx.now);
  const month = day.slice(0, 7);
  const path = join(ctx.content, "data", "metrics", `${month}.json`);
  const raw = await readFile(path, "utf8").catch(() => undefined);
  const current = metricsObject.parse(raw ? JSON.parse(raw) : { month, days: [] });
  if (current.days.some((d) => d.date === day)) return `metrics: ${day} already recorded`;
  const doc = await (options.collect ?? (() => collect({ now: () => ctx.now })))();
  const value = (key: keyof LiveDoc["figures"]) => {
    const figure = doc.figures[key];
    return figure && !figure.stale ? figure.value : undefined;
  };
  const height = value("height");
  const entry = {
    date: day,
    height: height === undefined ? undefined : Math.round(height),
    hashrate: value("hashrate"),
    difficulty: value("difficulty"),
    supply: value("supply"),
    transactions: (() => {
      const n = value("transactions24h");
      return n === undefined ? undefined : Math.round(n);
    })(),
  };
  const known = Object.entries(entry).filter(([k, v]) => k !== "date" && v !== undefined);
  if (!known.length) {
    ctx.report.failed.push(
      `metrics: no source answered (${doc.failed.join(", ") || "nothing read"})`,
    );
    return `metrics: nothing recorded for ${day}`;
  }
  const clean = Object.fromEntries(Object.entries(entry).filter(([, v]) => v !== undefined)) as {
    date: string;
  };
  const next = metricsObject.parse({
    ...current,
    month,
    updated: ctx.now.toISOString(),
    days: [...current.days, clean].sort((a, b) => a.date.localeCompare(b.date)),
  });
  await writeIfChanged(path, `${JSON.stringify(next, null, 2)}\n`);
  return `metrics: ${day} recorded in ${repoPath(ctx, path)} (${known.map(([k]) => k).join(", ")})`;
}
