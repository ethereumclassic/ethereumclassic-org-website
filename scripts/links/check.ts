import { spawn } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { ArchiveStatus } from "../../src/links/archive";
import { type Polite, RateLimited } from "./lib/http";
import { plain, putRecord, type Records } from "./lib/records";
import type { LinkState } from "./lib/state";

export type CheckResult =
  | { kind: "ok" }
  | { kind: "dead" | "blocked"; code?: number; text?: string }
  | { kind: "skip" };

export const failDaysToDead = 3;

const wallCodes = new Set([401, 403, 429, 999]);

export function classify(code: number | undefined): CheckResult {
  if (code !== undefined && code >= 200 && code < 300) return { kind: "ok" };
  if (code !== undefined && wallCodes.has(code)) return { kind: "blocked", code };
  return { kind: "dead", code };
}

export function oembedEndpoint(url: string): string | undefined {
  let host: string;
  try {
    host = new URL(url).hostname.toLowerCase();
  } catch {
    return undefined;
  }
  const q = encodeURIComponent(url);
  if (/(^|\.)youtube\.com$/.test(host) && /\/(watch|shorts\/|live\/)/.test(url)) {
    return `https://www.youtube.com/oembed?format=json&url=${q}`;
  }
  if (host === "youtu.be") return `https://www.youtube.com/oembed?format=json&url=${q}`;
  if (host === "odysee.com" && !/\/\$\//.test(url) && /\/@[^/]+\/[^/]+/.test(url)) {
    return `https://odysee.com/$/oembed?format=json&url=${q}`;
  }
  return undefined;
}

export function classifyOembed(status: number): CheckResult {
  if (status === 200) return { kind: "ok" };
  if (status === 404 || status === 400) return { kind: "dead", code: status };
  if (status === 401 || status === 403) return { kind: "blocked", code: status };
  return { kind: "skip" };
}

interface LycheeEntry {
  url: string;
  status?: { code?: number; text?: string };
}

export function parseLychee(json: string): Map<string, CheckResult> {
  const out = new Map<string, CheckResult>();
  const doc = JSON.parse(json) as Record<string, Record<string, LycheeEntry[]> | undefined>;
  const each = (map: string, fn: (e: LycheeEntry) => CheckResult) => {
    for (const entries of Object.values(doc[map] ?? {})) {
      for (const entry of entries) out.set(entry.url, fn(entry));
    }
  };
  each("success_map", () => ({ kind: "ok" }));
  each("excluded_map", () => ({ kind: "skip" }));
  each("timeout_map", (e) => ({ kind: "dead", text: e.status?.text ?? "timeout" }));
  each("error_map", (e) => {
    const code = e.status?.code;
    const result = classify(code);
    return result.kind === "ok" ? result : { ...result, text: e.status?.text };
  });
  return out;
}

const normalise = (url: string): string => {
  try {
    return new URL(url).href;
  } catch {
    return url;
  }
};

/**
 * lychee reports the WHATWG form of each URL (trailing slash added), so results are mapped back to
 * the recorded addresses.
 */
export function rekeyResults(
  urls: string[],
  results: Map<string, CheckResult>,
): Map<string, CheckResult> {
  const byKey = new Map<string, string[]>();
  for (const url of urls) {
    const key = normalise(url);
    byKey.set(key, [...(byKey.get(key) ?? []), url]);
  }
  const out = new Map<string, CheckResult>();
  for (const [reported, result] of results) {
    for (const url of byKey.get(normalise(reported)) ?? []) out.set(url, result);
  }
  return out;
}

const escapeAttr = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

export async function runLychee(
  urls: string[],
  options: { workDir: string; binary?: string; args?: string[] },
): Promise<Map<string, CheckResult>> {
  await mkdir(options.workDir, { recursive: true });
  const input = join(options.workDir, "urls.html");
  const output = join(options.workDir, "lychee.json");
  await writeFile(
    input,
    `<!doctype html><body>\n${urls.map((u) => `<a href="${escapeAttr(u)}">x</a>`).join("\n")}\n`,
  );
  const args = [
    "--format",
    "json",
    "--output",
    output,
    "--verbose",
    "--no-progress",
    "--max-concurrency",
    "16",
    "--timeout",
    "20",
    "--max-retries",
    "2",
    "--retry-wait-time",
    "3",
    "--user-agent",
    "Mozilla/5.0 (compatible; ethereumclassic.org link check)",
    ...(process.env.GITHUB_TOKEN ? ["--github-token", process.env.GITHUB_TOKEN] : []),
    ...(options.args ?? []),
    input,
  ];
  const code = await new Promise<number>((resolve, reject) => {
    const child = spawn(options.binary ?? "lychee", args, {
      stdio: ["ignore", "ignore", "inherit"],
    });
    child.on("error", reject);
    child.on("close", (c) => resolve(c ?? 1));
  });
  // lychee exits 2 when links fail, which is the normal day.
  if (code !== 0 && code !== 2) throw new Error(`lychee exited ${code}`);
  return rekeyResults(urls, parseLychee(await readFile(output, "utf8")));
}

export async function checkVideos(
  urls: string[],
  http: Polite,
  log?: (line: string) => void,
): Promise<Map<string, CheckResult>> {
  const out = new Map<string, CheckResult>();
  for (const url of urls) {
    const endpoint = oembedEndpoint(url);
    if (!endpoint) continue;
    try {
      const response = await http.get(endpoint);
      await response.body?.cancel().catch(() => undefined);
      out.set(url, classifyOembed(response.status));
    } catch (error) {
      if (error instanceof RateLimited) {
        log?.(`videos: ${error.message}, stopping`);
        break;
      }
      out.set(url, { kind: "skip" });
    }
  }
  return out;
}

export interface Transition {
  url: string;
  from: ArchiveStatus;
  to: ArchiveStatus;
}

export function foldResults(
  records: Records,
  state: LinkState,
  results: Map<string, CheckResult>,
  today: string,
): Transition[] {
  const transitions: Transition[] = [];
  for (const [url, result] of results) {
    const record = records.get(url);
    if (!record || record.origin === "manual" || result.kind === "skip") continue;
    if (result.kind === "ok") {
      state.checks[url] = { failDays: [], lastOk: today };
      // A parked domain answers too, so a dead link that a review pinned stays dead.
      const revived = record.status === "dead" && !record.pinned;
      if (revived || record.status === "unknown" || record.status === "blocked") {
        transitions.push({ url, from: record.status, to: "alive" });
      }
      continue;
    }
    const check = state.checks[url] ?? { failDays: [] };
    if (!check.failDays.includes(today)) check.failDays = [...check.failDays, today].slice(-10);
    check.lastKind = result.kind;
    check.lastCode = result.code;
    state.checks[url] = check;
    if (check.failDays.length < failDaysToDead) continue;
    const to: ArchiveStatus = result.kind;
    if (record.status === to) continue;
    if (record.status === "rotted" && to === "blocked") continue;
    transitions.push({ url, from: record.status, to });
  }
  return transitions.sort((a, b) => a.url.localeCompare(b.url));
}

export async function applyTransitions(
  contentRoot: string,
  records: Records,
  transitions: Transition[],
  today: string,
  options: { dryRun?: boolean } = {},
): Promise<number> {
  let written = 0;
  for (const t of transitions) {
    const record = records.get(t.url);
    if (!record) continue;
    const ok = await putRecord(
      contentRoot,
      records,
      { ...plain(record), status: t.to, since: today },
      options,
    );
    if (ok) written++;
  }
  return written;
}
