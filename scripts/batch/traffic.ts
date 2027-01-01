import { existsSync } from "node:fs";
import { join } from "node:path";
import { trafficDay } from "../../src/traffic/day";
import type { ExportDoc } from "../../src/traffic/export";
import { liveSite } from "../lib/live-site";
import { type BatchContext, writeIfChanged } from "./context";

/** How far back a run looks for days that earlier runs missed. */
const daysBack = 30;

export async function runTraffic(ctx: BatchContext): Promise<string> {
  const secret = ctx.env.NEOCLASSIC_EXPORT_SECRET;
  if (!secret) return "traffic: skipped, NEOCLASSIC_EXPORT_SECRET is not set";
  const base = ctx.env.NEOCLASSIC_EXPORT_URL ?? `${liveSite}/export`;
  const recorded: string[] = [];
  for (let back = 1; back <= daysBack; back++) {
    const day = new Date(ctx.now.getTime() - back * 86_400_000).toISOString().slice(0, 10);
    const path = join(ctx.content, "data", "traffic", `${day}.json`);
    if (existsSync(path)) continue;
    let problem: string;
    try {
      const doc = await ctx.http.json<ExportDoc>(`${base}?date=${day}`, {
        headers: { authorization: `Bearer ${secret}` },
      });
      if (doc.pageViews !== undefined) {
        await writeIfChanged(path, `${JSON.stringify(trafficDay(day, doc), null, 2)}\n`);
        recorded.push(`${day} (analytics ${doc.analytics})`);
        continue;
      }
      problem = `the export had nothing for ${day} (${doc.errors.join(", ")})`;
    } catch (error) {
      // Nothing answers, so the other days would only wait for the same.
      if (back === 1) ctx.report.failed.push(`traffic: ${(error as Error).message}`);
      break;
    }
    // Only yesterday's is news. An older gap failed on its own day already.
    if (back === 1) ctx.report.failed.push(`traffic: ${problem}`);
  }
  return `traffic: ${recorded.join(", ") || "nothing new"}`;
}
