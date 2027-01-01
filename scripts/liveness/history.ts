// What the audit has seen of each listing over time, and the retirement
// policy built on it (istora, 2026-10-29). A listing is retired only when
// its site has been down for at least two months, or at once when the site
// itself announces the end (a shutdown notice, "permanently terminated")
// or the product never worked (a frame a browser shows blank). Two months
// is proven by our own probes or by the Wayback Machine.
//
// Our own probes prove it when the listed URL was seen down on every run
// from firstSeenDown, at least 60 days ago, on at least two days, the last
// within a week. A run that sees it working, from either network, ends the
// streak.
//
// The Wayback Machine proves it when its CDX index of the host has only
// failing captures (status outside 2xx and 3xx) since some capture at
// least 60 days old, and no good capture after that. A last good capture
// long ago with nothing after it is no proof, the archive simply stopped
// looking, so the streak starts on the day we first saw it down.
//
// The record lives in scripts/liveness/history.json, keyed by project id
// and URL.

import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { siteOf } from "./fetch";

export const twoMonthsDays = 60;
const freshDays = 7;

/** One look at a URL from one network. */
export interface Observation {
  on: string;
  network: string;
  /** Up, down, or unknown when the probe could not tell (a 403, a timeout). */
  state: "up" | "down" | "unknown";
  detail: string;
}

export interface WaybackFinding {
  checkedOn: string;
  query: string;
  captures: number;
  lastGood?: string;
  /** The first failing capture after the last good one. */
  downSince?: string;
  proven: boolean;
  why: string;
}

export interface HistoryEntry {
  firstSeenDown?: string;
  lastSeenDown?: string;
  lastSeenUp?: string;
  /** Days in the current down streak with a probe that saw it down. */
  downDays?: string[];
  reason?: string;
  /** Closed for good, from the site's own notice or a product that never worked. */
  closed?: string;
  observations: Observation[];
  wayback?: WaybackFinding;
}

export interface History {
  updatedAt: string;
  networks: Record<string, string>;
  /** Project id, then the URL that was probed. */
  projects: Record<string, Record<string, HistoryEntry>>;
}

export const historyFile = (root: string) => join(root, "scripts/liveness/history.json");

export async function readHistory(root: string): Promise<History> {
  try {
    return JSON.parse(await readFile(historyFile(root), "utf8")) as History;
  } catch {
    return { updatedAt: "", networks: {}, projects: {} };
  }
}

export async function writeHistory(root: string, history: History): Promise<string> {
  const file = historyFile(root);
  const projects = Object.fromEntries(
    Object.entries(history.projects).sort(([a], [b]) => a.localeCompare(b)),
  );
  await writeFile(file, `${JSON.stringify({ ...history, projects }, null, 2)}\n`);
  return file;
}

export const daysBetween = (a: string, b: string) =>
  Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);

export function addDays(date: string, days: number): string {
  return new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10);
}

/**
 * Adds one run's observations of a URL. Down from every network that could
 * tell extends the streak, up from any network ends it, unknown changes
 * nothing.
 */
export function observe(
  history: History,
  id: string,
  url: string,
  seen: readonly Observation[],
  options: { reason?: string; closed?: boolean } = {},
): HistoryEntry {
  if (!history.projects[id]) history.projects[id] = {};
  const byUrl = history.projects[id];
  const entry: HistoryEntry = byUrl[url] ?? { observations: [] };
  byUrl[url] = entry;
  const on = seen[0]?.on;
  if (!on) return entry;
  // A rerun the same day replaces that day's observations.
  entry.observations = [
    ...entry.observations.filter(
      (o) => !seen.some((s) => s.on === o.on && s.network === o.network),
    ),
    ...seen,
  ].sort((a, b) => a.on.localeCompare(b.on) || a.network.localeCompare(b.network));
  const up = seen.some((s) => s.state === "up");
  const down = !up && seen.some((s) => s.state === "down");
  if (up) {
    entry.lastSeenUp = on;
    delete entry.firstSeenDown;
    delete entry.lastSeenDown;
    delete entry.downDays;
    delete entry.closed;
  } else if (down) {
    entry.firstSeenDown ??= on;
    entry.lastSeenDown = on;
    entry.downDays = [...new Set([...(entry.downDays ?? []), on])].sort();
    if (options.reason) entry.reason = options.reason;
    if (options.closed) entry.closed ??= on;
  }
  return entry;
}

export interface Evidence {
  proven: boolean;
  /** The first day the evidence has it down. */
  since?: string;
  why: string;
}

/** Whether our own probes have seen the URL down for two months. */
export function ownEvidence(entry: HistoryEntry | undefined, today: string): Evidence {
  if (!entry?.firstSeenDown || !entry.lastSeenDown)
    return { proven: false, why: "our probes have not seen it down" };
  const days = entry.downDays?.length ?? 0;
  const span = daysBetween(entry.firstSeenDown, today);
  const since = entry.firstSeenDown;
  if (span < twoMonthsDays)
    return {
      proven: false,
      since,
      why: `our probes have seen it down since ${since}, ${span} days`,
    };
  if (days < 2) return { proven: false, since, why: `only one probe since ${since} saw it down` };
  if (daysBetween(entry.lastSeenDown, today) > freshDays)
    return {
      proven: false,
      since,
      why: `the last probe that saw it down was on ${entry.lastSeenDown}, more than a week ago`,
    };
  return {
    proven: true,
    since,
    why: `our probes saw it down on ${days} days from ${since} to ${entry.lastSeenDown}, and never up`,
  };
}

const cdxEndpoint = "https://web.archive.org/cdx/search/cdx";

/** The CDX query for every capture of a host's front page since `from`. */
export function cdxDownQuery(url: string, from: string): string {
  const host = new URL(url).hostname.replace(/^www\./, "");
  const params = new URLSearchParams({
    url: host,
    output: "json",
    fl: "timestamp,statuscode",
    from: from.replace(/-/g, ""),
  });
  return `${cdxEndpoint}?${params}`;
}

export interface Capture {
  on: string;
  status: number | undefined;
}

/** The rows of a CDX answer with `fl=timestamp,statuscode`, header dropped. */
export function parseCaptures(body: string): Capture[] {
  const rows = JSON.parse(body.trim() || "[]") as unknown;
  if (!Array.isArray(rows)) throw new Error("CDX answered something that is not a list");
  return rows
    .filter((r): r is [string, string] => Array.isArray(r) && /^\d{14}$/.test(String(r[0])))
    .map(([ts, code]) => ({
      on: `${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)}`,
      status: /^\d{3}$/.test(code) ? Number(code) : undefined,
    }))
    .sort((a, b) => a.on.localeCompare(b.on));
}

const good = (c: Capture) => c.status !== undefined && c.status >= 200 && c.status < 400;
const failing = (c: Capture) => c.status !== undefined && !good(c);

/** Whether the Wayback Machine's captures show the host down for two months. */
export function waybackEvidence(
  captures: readonly Capture[],
  today: string,
): Evidence & {
  lastGood?: string;
} {
  const judged = captures.filter((c) => c.status !== undefined);
  const lastGoodAt = judged.findLastIndex(good);
  const lastGood = lastGoodAt >= 0 ? judged[lastGoodAt]?.on : undefined;
  const after = judged.slice(lastGoodAt + 1).filter(failing);
  const first = after[0];
  const withGood = lastGood ? { lastGood } : {};
  if (!first) {
    if (lastGood)
      return {
        proven: false,
        ...withGood,
        why: `the last capture, on ${lastGood}, is good`,
      };
    return { proven: false, why: "no capture in the window" };
  }
  const age = daysBetween(first.on, today);
  const statuses = [...new Set(after.map((c) => c.status))].join(", ");
  if (age < twoMonthsDays)
    return {
      proven: false,
      since: first.on,
      ...withGood,
      why: `failing captures (${statuses}) only since ${first.on}, ${age} days${lastGood ? `, good on ${lastGood}` : ""}`,
    };
  return {
    proven: true,
    since: first.on,
    ...withGood,
    why: `only failing captures (${statuses}) from ${first.on} to ${after.at(-1)?.on}${lastGood ? `, the last good one on ${lastGood}` : ""}`,
  };
}

export type Decision =
  | { action: "retire"; kind: "closed" | "down"; since: string; why: string }
  | { action: "hold"; why: string };

/**
 * What the policy does with a project the audit judged closed or dead.
 * `wayback` is asked only when our own probes do not settle it.
 */
export async function decide(options: {
  closed: boolean;
  entry: HistoryEntry | undefined;
  today: string;
  wayback?: () => Promise<WaybackFinding | undefined>;
}): Promise<Decision> {
  const { entry, today } = options;
  if (options.closed)
    return {
      action: "retire",
      kind: "closed",
      since: entry?.closed ?? today,
      why: "the site announces the end or never worked",
    };
  const own = ownEvidence(entry, today);
  if (own.proven && own.since)
    return { action: "retire", kind: "down", since: own.since, why: own.why };
  const wb = await options.wayback?.();
  if (wb?.proven && wb.downSince)
    return {
      action: "retire",
      kind: "down",
      since: wb.downSince,
      why: `in the Wayback Machine ${wb.why}`,
    };
  return {
    action: "hold",
    why: `${own.why}${wb ? `, in the Wayback Machine ${wb.why}` : ""}`,
  };
}

/** The finding a CDX answer gives, for the history file. */
export function waybackFinding(query: string, body: string, today: string): WaybackFinding {
  const captures = parseCaptures(body);
  const e = waybackEvidence(captures, today);
  return {
    checkedOn: today,
    query,
    captures: captures.length,
    ...(e.lastGood ? { lastGood: e.lastGood } : {}),
    ...(e.since ? { downSince: e.since } : {}),
    proven: e.proven,
    why: e.why,
  };
}

/** Asks the CDX API about a URL's host over the last year. */
export async function askWayback(
  get: (url: string) => Promise<Response>,
  url: string,
  today: string,
): Promise<WaybackFinding> {
  const from = addDays(today, -365);
  const ask = async (target: string) => {
    const query = cdxDownQuery(target, from);
    const res = await get(query);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return waybackFinding(query, await res.text(), today);
  };
  const finding = await ask(url);
  // A subdomain the archive never captured, swap.example.com, falls back to the site.
  const host = new URL(url).hostname.replace(/^www\./, "");
  const site = siteOf(host);
  if (finding.captures > 0 || site === host) return finding;
  return ask(`https://${site}/`);
}
