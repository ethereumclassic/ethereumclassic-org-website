import { spawn } from "node:child_process";
import { availableParallelism } from "node:os";
import { join } from "node:path";
import { enabledLocales } from "../i18n/locales";
import { localizePath } from "../i18n/paths";
import { checkLinks, type LinkCheckResult } from "./link-check";
import { chromeContentRoutes, pathOf, plannedRoutes } from "./routes";

function servedUnbuilt(): readonly string[] {
  if (!process.env.NEOCLASSIC_CONTENT) return plannedRoutes;
  const chrome = enabledLocales.flatMap((locale) =>
    chromeContentRoutes.map((route) => pathOf(localizePath(route, locale.code))),
  );
  return [...plannedRoutes, ...chrome];
}

interface ShardOptions {
  fragmentTargets: boolean;
  assets: boolean;
  indexed: boolean;
  scripts?: boolean;
}

const minPages = 4_000;

function shard(
  dir: string,
  index: number,
  count: number,
  options: ShardOptions,
): Promise<LinkCheckResult> {
  return new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [
        "--import",
        "tsx",
        join(process.cwd(), "scripts/link-check-shard.ts"),
        dir,
        String(index),
        String(count),
        options.fragmentTargets ? "1" : "0",
        options.assets ? "1" : "0",
        options.indexed ? "1" : "0",
        options.scripts ? "1" : "0",
      ],
      { stdio: ["ignore", "pipe", "inherit"] },
    );
    const out: Buffer[] = [];
    child.stdout.on("data", (chunk: Buffer) => out.push(chunk));
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) reject(new Error(`link check slice ${index + 1} of ${count} exited ${code}`));
      else resolve(JSON.parse(Buffer.concat(out).toString("utf8")) as LinkCheckResult);
    });
  });
}

export async function checkLinksInParallel(
  dir: string,
  pages: number,
  options: ShardOptions,
): Promise<LinkCheckResult> {
  const count = Math.min(availableParallelism(), 8);
  if (count < 2 || pages < minPages) {
    return checkLinks(dir, { planned: servedUnbuilt(), ...options });
  }
  const slices = await Promise.all(
    Array.from({ length: count }, (_, i) => shard(dir, i, count, options)),
  );
  return slices.reduce(
    (all, r) => ({
      pages: all.pages + r.pages,
      links: all.links + r.links,
      anchors: all.anchors + r.anchors,
      errors: [...all.errors, ...r.errors],
      ...(options.assets ? { assets: [...(all.assets ?? []), ...(r.assets ?? [])] } : {}),
      ...(options.indexed ? { indexed: [...(all.indexed ?? []), ...(r.indexed ?? [])] } : {}),
      ...(options.scripts
        ? { scripts: [...new Set([...(all.scripts ?? []), ...(r.scripts ?? [])])] }
        : {}),
    }),
    { pages: 0, links: 0, anchors: 0, errors: [] } as LinkCheckResult,
  );
}
