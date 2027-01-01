// pnpm dev [--locales en,ja|all] plus any astro dev flags. English only unless asked (also
// NEOCLASSIC_LOCALES), with a larger Node heap and a restart when it runs out. Output is copied to
// .cache/dev.log.

import { type ChildProcess, spawn } from "node:child_process";
import { createWriteStream, mkdirSync, readFileSync } from "node:fs";
import { constants, totalmem } from "node:os";
import { resolve } from "node:path";
import { stripVTControlCharacters } from "node:util";
import { locales } from "../src/i18n/locales";

const logFile = ".cache/dev.log";

export function devArguments(
  args: readonly string[],
  env: Record<string, string | undefined> = process.env,
): { locales: string; rest: string[] } {
  const rest: string[] = [];
  let asked = env.NEOCLASSIC_LOCALES || "en";
  for (let i = 0; i < args.length; i++) {
    const arg = args[i] as string;
    if (arg === "--locales") asked = args[++i] ?? "";
    else if (arg.startsWith("--locales=")) asked = arg.slice("--locales=".length);
    else rest.push(arg);
  }
  const enabled = locales.filter((locale) => locale.enabled).map((locale) => locale.code);
  const codes = asked === "all" ? enabled : asked.split(",").map((code) => code.trim());
  const unknown = codes.filter((code) => !enabled.includes(code));
  if (unknown.length) {
    throw new Error(
      `--locales takes "all" or codes from ${enabled.join(", ")}, not "${unknown.join(", ")}"`,
    );
  }
  return { locales: codes.join(","), rest };
}

export function heapSize(memoryBytes: number): number {
  return Math.round(Math.min(5120, Math.max(2048, memoryBytes / 2 ** 20 / 2)));
}

export const ranOutOfMemory = (code: number | null, signal: NodeJS.Signals | null): boolean =>
  signal === "SIGABRT" || code === 128 + constants.signals.SIGABRT;

export function runningServer(file = ".astro/dev.json"): string | undefined {
  try {
    const { pid, url } = JSON.parse(readFileSync(file, "utf8")) as { pid: number; url: string };
    process.kill(pid, 0);
    return url;
  } catch {
    return undefined;
  }
}

async function main(args: string[]): Promise<number> {
  const { locales: served, rest } = devArguments(args);
  const running = rest.some((arg) => arg === "--force" || arg === "--ignore-lock")
    ? undefined
    : runningServer();
  if (running) {
    throw new Error(
      `a server is already running at ${running}, stop it there with Ctrl-C or with "pnpm astro dev stop"`,
    );
  }
  const limit = process.constrainedMemory();
  const heap = heapSize(limit > 0 ? Math.min(limit, totalmem()) : totalmem());
  const options = process.env.NODE_OPTIONS ?? "";
  const color = process.stdout.isTTY && !process.env.NO_COLOR;
  const env = {
    ...process.env,
    NEOCLASSIC_LOCALES: served,
    NODE_OPTIONS: options.includes("max-old-space-size")
      ? options
      : `${options} --max-old-space-size=${heap}`.trim(),
    // Under a coding agent astro dev moves itself to the background and gives up if not ready in
    // 30 seconds. This keeps it in the foreground.
    ASTRO_DEV_BACKGROUND: "1",
    ...(color ? { FORCE_COLOR: "1" } : {}),
  };

  mkdirSync(".cache", { recursive: true });
  const log = createWriteStream(logFile);
  const show = (text: string) => {
    process.stdout.write(text);
    log.write(stripVTControlCharacters(text));
  };
  const more = served === "en" ? ", --locales all for every language" : "";
  show(`dev: serving ${served}${more}. Log in ${logFile}\n`);

  let child: ChildProcess | undefined;
  let stopping = false;
  process.on("SIGINT", () => {
    stopping = true;
  });
  for (const signal of ["SIGTERM", "SIGHUP"] as const) {
    process.on(signal, () => {
      stopping = true;
      child?.kill(signal);
    });
  }

  for (;;) {
    const started = Date.now();
    const server = spawn(
      process.execPath,
      [resolve("node_modules/astro/bin/astro.mjs"), "dev", ...rest],
      { stdio: ["inherit", "pipe", "pipe"], env },
    );
    child = server;
    for (const stream of [server.stdout, server.stderr]) {
      stream.setEncoding("utf8").on("data", show);
    }
    const [code, signal] = await new Promise<[number | null, NodeJS.Signals | null]>((done) =>
      server.on("close", (...end) => done(end)),
    );
    if (stopping) return 0;
    if (!ranOutOfMemory(code, signal)) {
      if (signal) show(`dev: the server was stopped by ${signal}\n`);
      return code ?? 1;
    }
    if (Date.now() - started < 120_000) {
      show("dev: the server ran out of memory while starting, fewer --locales need less\n");
      return 1;
    }
    show("dev: the server ran out of memory, starting it again\n");
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (error: Error) => {
      console.error(`dev: ${error.message}`);
      process.exit(1);
    },
  );
}
