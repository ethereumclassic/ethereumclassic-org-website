// pnpm build. astro build, incremental by default, full on the first build of each UTC day (which
// publishes dated posts) or with NEOCLASSIC_FULL_BUILD=1. NEOCLASSIC_CACHE=off or clear resets
// caching.

import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { availableParallelism, freemem, totalmem } from "node:os";
import { join, resolve } from "node:path";
import { cacheMode } from "../src/build-cache";

const cacheDir = resolve(process.env.NEOCLASSIC_CACHE_DIR ?? "node_modules/.astro");
const marker = join(cacheDir, "last-full-build");

export function needsFullBuild(last: string | undefined, now: Date, env = process.env): boolean {
  if (env.NEOCLASSIC_FULL_BUILD === "1") return true;
  if (cacheMode(env) !== "on") return true;
  if (!last) return true;
  return last.slice(0, 10) !== now.toISOString().slice(0, 10);
}

export async function logManifest(when: string): Promise<void> {
  const raw = await readFile(join(cacheDir, "incremental-build.json"), "utf8").catch(() => "");
  if (!raw) {
    console.log(`build: ${when}, no incremental manifest`);
    return;
  }
  const m = JSON.parse(raw) as {
    configHash: string;
    lockfileHash: string;
    routes: Record<
      string,
      { dependencyHash: string; paths: Record<string, { cacheKey?: string }> }
    >;
  };
  const short = (value: string) => value.slice(0, 10);
  console.log(`build: ${when}, config ${short(m.configHash)}, lockfile ${short(m.lockfileHash)}`);
  for (const [route, entry] of Object.entries(m.routes)) {
    const paths = Object.entries(entry.paths).sort(([a], [b]) => a.localeCompare(b));
    const keys = createHash("sha256")
      .update(paths.map(([p, v]) => `${p} ${v.cacheKey ?? ""}`).join("\n"))
      .digest("hex");
    console.log(
      `build:   ${route} code ${short(entry.dependencyHash)}, ${paths.length} paths, keys ${short(keys)}`,
    );
  }
}

async function main(args: string[]): Promise<number> {
  const now = new Date();
  if (cacheMode() === "clear") {
    await rm(cacheDir, { recursive: true, force: true });
    console.log(`build: cleared ${cacheDir} (NEOCLASSIC_CACHE=clear)`);
  }
  const last = (await readFile(marker, "utf8").catch(() => "")).trim() || undefined;
  const full = needsFullBuild(last, now);
  console.log(
    full
      ? `build: full build (${last ? `last full build ${last}` : "no full build recorded"})`
      : `build: incremental build (full build already ran ${last})`,
  );
  console.log(
    `build: ${availableParallelism()} CPUs, ${Math.round(totalmem() / 2 ** 30)} GB memory`,
  );
  await logManifest("cache before");
  const astro = resolve("node_modules/astro/bin/astro.mjs");
  const code = await new Promise<number>((done) => {
    const child = spawn(process.execPath, [astro, "build", ...(full ? ["--force"] : []), ...args], {
      stdio: "inherit",
    });
    // Sample memory, since a build killed for memory dies with no message of its own.
    let peak = 0;
    let lowest = freemem();
    const sample = setInterval(() => {
      const rss = Number(
        /VmRSS:\s+(\d+)/.exec(readFileSync(`/proc/${child.pid}/status`, "utf8"))?.[1] ?? 0,
      );
      peak = Math.max(peak, rss * 1024);
      lowest = Math.min(lowest, freemem());
    }, 2000);
    sample.unref();
    child.on("exit", (status, signal) => {
      clearInterval(sample);
      const gb = (bytes: number) => (bytes / 2 ** 30).toFixed(1);
      console.log(
        `build: astro ${signal ? `killed by ${signal}` : `exited ${status}`}, peak ${gb(peak)} GB, least free ${gb(lowest)} GB`,
      );
      done(status ?? 1);
    });
  });
  await logManifest("cache after");
  if (code === 0 && full) {
    await mkdir(cacheDir, { recursive: true });
    await writeFile(marker, `${now.toISOString()}\n`);
  }
  return code;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main(process.argv.slice(2)).then((code) => process.exit(code));
}
