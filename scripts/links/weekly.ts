import { existsSync, statSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parse } from "yaml";
import type { ArchiveRecord } from "../../src/links/archive";
import { listDataFiles } from "../../src/loaders/folder";
import type { Polite } from "./lib/http";
import type { Records } from "./lib/records";
import { daysBetween } from "./lib/state";
import { isEnglish } from "./live";

export interface Moved {
  url: string;
  to: string;
  reason: string;
}
export interface RotCandidate {
  url: string;
  signal: string;
  snapshot?: string;
}
export interface RedirectProposal {
  path: string;
  count: number;
  to?: string;
}
export interface WeeklyProposals {
  date: string;
  looked: number;
  moved: Moved[];
  rotted: RotCandidate[];
  noSnapshot: { url: string; since?: string }[];
  staleFacts: { file: string; date: string }[];
  redirects: RedirectProposal[];
}

const parkingMarkers =
  /domain (name )?(is|may be) for sale|buy this domain|this domain (name )?has expired|parked (free|domain)|sedoparking|parkingcrew|bodis\.com|afternic|hugedomains|dan\.com\/|domain has been registered|godaddy\.com\/forsale/i;

export function siteOf(host: string): string {
  const labels = host
    .toLowerCase()
    .replace(/^www\./, "")
    .split(".");
  const tail = labels.slice(-2).join(".");
  if (labels.length > 2 && /^(co|com|org|net|ac|gov)\.[a-z]{2}$/.test(tail)) {
    return labels.slice(-3).join(".");
  }
  return tail;
}

export function titleOf(html: string): string {
  return (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

export function titleLikeness(a: string, b: string): number {
  const words = (s: string) =>
    new Set(
      s
        .toLowerCase()
        .split(/[^\p{L}\p{N}]+/u)
        .filter((w) => w.length > 2),
    );
  const x = words(a);
  const y = words(b);
  if (!x.size || !y.size) return 1;
  let shared = 0;
  for (const w of x) if (y.has(w)) shared++;
  return shared / Math.min(x.size, y.size);
}

interface Followed {
  status: number;
  final: string;
  permanent: boolean;
  body: string;
}

async function follow(http: Polite, url: string): Promise<Followed> {
  let at = url;
  let permanent = true;
  for (let hop = 0; hop < 6; hop++) {
    const response = await http.get(at, { redirect: "manual" });
    const location = response.headers.get("location");
    if (response.status >= 300 && response.status < 400 && location) {
      await response.body?.cancel().catch(() => undefined);
      if (response.status !== 301 && response.status !== 308) permanent = false;
      at = new URL(location, at).toString();
      continue;
    }
    const body = response.ok ? (await response.text()).slice(0, 200_000) : "";
    if (!response.ok) await response.body?.cancel().catch(() => undefined);
    return { status: response.status, final: at, permanent: permanent && at !== url, body };
  }
  return { status: 0, final: at, permanent: false, body: "" };
}

const sameAddress = (a: string, b: string) =>
  a.replace(/^http:/, "https:").replace(/\/$/, "") ===
  b.replace(/^http:/, "https:").replace(/\/$/, "");

async function githubRename(http: Polite, url: string): Promise<string | undefined> {
  const m = url.match(/^https?:\/\/github\.com\/([A-Za-z0-9-]+)\/([A-Za-z0-9._-]+)(\/.*)?$/);
  if (!m) return undefined;
  const repo = (m[2] ?? "").replace(/\.git$/, "");
  const response = await http.get(`https://api.github.com/repos/${m[1]}/${repo}`, {
    headers: { accept: "application/vnd.github+json" },
  });
  if (!response.ok) {
    await response.body?.cancel().catch(() => undefined);
    return undefined;
  }
  const data = (await response.json()) as { full_name?: string };
  if (!data.full_name || data.full_name.toLowerCase() === `${m[1]}/${repo}`.toLowerCase()) {
    return undefined;
  }
  return `https://github.com/${data.full_name}${m[3] ?? ""}`;
}

/** The Wayback Machine limits a run by address, and waiting it out took the job past its hour. */
const refusals = 3;

export function isoWeek(day: string): number {
  const d = new Date(`${day}T00:00:00Z`);
  const thursday = new Date(d);
  thursday.setUTCDate(d.getUTCDate() + 3 - ((d.getUTCDay() + 6) % 7));
  const yearStart = Date.UTC(thursday.getUTCFullYear(), 0, 1);
  return Math.ceil(((thursday.getTime() - yearStart) / 86_400_000 + 1) / 7);
}

export function weeklySelection(records: Records, today: string, slice: number): ArchiveRecord[] {
  const auto = [...records.values()].filter((r) => r.origin === "auto");
  const dead = auto.filter((r) => r.status === "dead");
  const alive = auto.filter((r) => r.status === "alive").sort((a, b) => a.url.localeCompare(b.url));
  const turns = Math.max(1, Math.ceil(alive.length / slice));
  const turn = isoWeek(today) % turns;
  return [...dead, ...alive.slice(turn * slice, (turn + 1) * slice)];
}

export async function readNotFound(
  contentRoot: string,
  today: string,
  extra?: string,
): Promise<Map<string, number>> {
  const counts = new Map<string, number>();
  const add = (path: string, count: number) => counts.set(path, (counts.get(path) ?? 0) + count);
  for (const { name, path } of await listDataFiles(join(contentRoot, "data/traffic"), [".json"])) {
    const day = name.replace(/\.json$/, "");
    if (daysBetween(day, today) > 28) continue;
    const data = JSON.parse(await readFile(path, "utf8")) as {
      topMissing?: { path: string; count: number }[];
    };
    for (const row of data.topMissing ?? []) add(row.path, row.count);
  }
  if (extra) {
    const rows = JSON.parse(await readFile(extra, "utf8")) as { path: string; count: number }[];
    for (const row of rows) add(row.path, row.count);
  }
  return counts;
}

/** Whether the site has something at `path` now, a page, a file in public/ or a redirect. */
export function answered(
  site: { pages: ReadonlySet<string>; publicDir: string; rules: readonly string[] },
  path: string,
): boolean {
  const bare = path.replace(/\/+$/, "");
  if (!bare || site.pages.has(bare) || site.pages.has(`${bare}/`)) return true;
  const file = join(site.publicDir, bare);
  if (existsSync(file) && statSync(file).isFile()) return true;
  for (const from of site.rules) {
    if (from === path || from === bare || from === `${bare}/`) return true;
    if (from.endsWith("*") && path.startsWith(from.slice(0, -1))) return true;
  }
  return false;
}

export function guessTarget(pages: string[], path: string): string | undefined {
  const last = path
    .replace(/\/+$/, "")
    .split("/")
    .pop()
    ?.toLowerCase()
    .replace(/\.html?$/, "");
  if (!last) return undefined;
  const hits = pages.filter((p) => p.replace(/\/+$/, "").split("/").pop()?.toLowerCase() === last);
  return hits.length === 1 ? hits[0] : undefined;
}

async function readFacts(contentRoot: string, today: string) {
  const out: { file: string; date: string }[] = [];
  for (const { path } of await listDataFiles(join(contentRoot, "data/facts"), [".yaml", ".yml"])) {
    const data = parse(await readFile(path, "utf8")) as { date?: string } | null;
    if (data?.date && daysBetween(String(data.date), today) > 365) {
      out.push({ file: path.slice(contentRoot.length + 1), date: String(data.date) });
    }
  }
  return out;
}

export async function weeklyPass(options: {
  contentRoot: string;
  /** The paths of every page on the site. */
  pages: string[];
  publicDir: string;
  records: Records;
  today: string;
  /** One per lane. Links on the same host share a lane. */
  web: readonly Polite[];
  wayback: Polite;
  github: Polite;
  slice: number;
  githubCap?: number;
  notFoundFile?: string;
  minNotFound?: number;
  log?: (line: string) => void;
}): Promise<WeeklyProposals> {
  const { records, today } = options;
  const out: WeeklyProposals = {
    date: today,
    looked: 0,
    moved: [],
    rotted: [],
    noSnapshot: [],
    staleFacts: [],
    redirects: [],
  };
  let githubAsked = 0;
  let refused = 0;
  const look = async (record: ArchiveRecord, web: Polite): Promise<void> => {
    out.looked++;
    if (record.status === "dead" && !record.snapshot) {
      out.noSnapshot.push({ url: record.url, since: record.since });
    }
    try {
      if (/^https?:\/\/github\.com\//.test(record.url) && githubAsked < (options.githubCap ?? 40)) {
        githubAsked++;
        const renamed = await githubRename(options.github, record.url);
        if (renamed) {
          out.moved.push({
            url: record.url,
            to: renamed,
            reason: "GitHub reports the repository renamed",
          });
          return;
        }
      }
      const page = await follow(web, record.url);
      const finalSite = siteOf(new URL(page.final).hostname);
      const site = siteOf(new URL(record.url).hostname);
      if (page.status >= 200 && page.status < 300 && finalSite !== site) {
        out.rotted.push({
          url: record.url,
          signal: `redirects to another site, ${page.final}`,
          snapshot: record.snapshot,
        });
        return;
      }
      if (page.status >= 200 && page.status < 300 && parkingMarkers.test(page.body)) {
        out.rotted.push({
          url: record.url,
          signal: "the page reads like a parked or for-sale domain",
          snapshot: record.snapshot,
        });
        return;
      }
      if (
        page.status >= 200 &&
        page.status < 300 &&
        page.permanent &&
        !sameAddress(page.final, record.url)
      ) {
        out.moved.push({
          url: record.url,
          to: page.final,
          reason: "permanent redirect within the same site",
        });
        return;
      }
      if (
        page.status >= 200 &&
        page.status < 300 &&
        record.snapshot &&
        record.status === "alive" &&
        refused < refusals
      ) {
        const raw = record.snapshot.replace(/\/web\/(\d{14})\//, "/web/$1id_/");
        const then = await options.wayback.get(raw).catch(() => undefined);
        if (!then) {
          refused++;
          if (refused === refusals) {
            options.log?.(
              "weekly: the Wayback Machine does not answer, the other titles are not compared",
            );
          }
          return;
        }
        refused = 0;
        const thenTitle = then.ok ? titleOf((await then.text()).slice(0, 200_000)) : "";
        const nowTitle = titleOf(page.body);
        if (thenTitle && nowTitle && titleLikeness(thenTitle, nowTitle) < 0.2) {
          out.rotted.push({
            url: record.url,
            signal: `title changed from "${thenTitle.slice(0, 80)}" to "${nowTitle.slice(0, 80)}"`,
            snapshot: record.snapshot,
          });
        }
      }
    } catch (error) {
      options.log?.(`weekly: ${record.url}, ${(error as Error).message}`);
    }
  };
  const hosts = new Map<string, ArchiveRecord[]>();
  for (const record of weeklySelection(records, today, options.slice)) {
    const { host } = new URL(record.url);
    hosts.set(host, [...(hosts.get(host) ?? []), record]);
  }
  const queue = [...hosts.values()];
  await Promise.all(
    options.web.map(async (web) => {
      for (let batch = queue.shift(); batch; batch = queue.shift()) {
        for (const record of batch) await look(record, web);
      }
    }),
  );
  const byUrl = (a: { url: string }, b: { url: string }) => a.url.localeCompare(b.url);
  out.moved.sort(byUrl);
  out.rotted.sort(byUrl);
  out.noSnapshot.sort(byUrl);
  out.staleFacts = await readFacts(options.contentRoot, today);
  const rulesText = existsSync(join(options.publicDir, "_redirects"))
    ? await readFile(join(options.publicDir, "_redirects"), "utf8")
    : "";
  const rules = rulesText
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => l.split(/\s+/)[0] ?? "");
  const site = { pages: new Set(options.pages), publicDir: options.publicDir, rules };
  const english = options.pages.filter(isEnglish);
  const missing = await readNotFound(options.contentRoot, today, options.notFoundFile);
  for (const [path, count] of [...missing].sort((a, b) => b[1] - a[1])) {
    if (count < (options.minNotFound ?? 3)) continue;
    if (answered(site, path)) continue;
    out.redirects.push({ path, count, to: guessTarget(english, path) });
  }
  return out;
}

export async function writeProposals(dir: string, p: WeeklyProposals): Promise<string[]> {
  await mkdir(dir, { recursive: true });
  const files: Record<string, string> = {
    "moved.md": [
      `# Moved Links, ${p.date}`,
      "",
      ...(p.moved.length
        ? p.moved.map((m) => `- ${m.url} to ${m.to}. ${m.reason}`)
        : ["No moved targets found this week."]),
    ].join("\n"),
    "rotted.md": [
      `# Rot Candidates, ${p.date}`,
      "",
      "Each one only proposes rotted. Compare the page with the sentence that links it before marking the record.",
      "",
      ...(p.rotted.length
        ? p.rotted.map(
            (r) => `- ${r.url}, ${r.signal}${r.snapshot ? ` (snapshot ${r.snapshot})` : ""}`,
          )
        : ["No rot candidates this week."]),
    ].join("\n"),
    "no-snapshot.md": [
      `# Dead Links Without a Snapshot, ${p.date}`,
      "",
      ...(p.noSnapshot.length
        ? p.noSnapshot.map((n) => `- ${n.url}${n.since ? `, dead since ${n.since}` : ""}`)
        : ["Every dead link has a snapshot."]),
    ].join("\n"),
    "stale-facts.md": [
      `# Stale Facts, ${p.date}`,
      "",
      ...(p.staleFacts.length
        ? p.staleFacts.map((f) => `- ${f.file}, dated ${f.date}`)
        : ["No fact is older than a year."]),
    ].join("\n"),
    "redirects.txt": [
      `# Proposed _redirects lines for frequent 404 paths, ${p.date}`,
      "# A line without a target needs one chosen by hand.",
      ...p.redirects.map((r) =>
        r.to ? `${r.path} ${r.to} 301 # ${r.count} hits` : `# ${r.path} ? 301 # ${r.count} hits`,
      ),
    ].join("\n"),
  };
  files["README.md"] = [
    `# Weekly Link Pass, ${p.date}`,
    "",
    `${p.looked} archive records looked at. ${p.moved.length} moved, ${p.rotted.length} rot candidates, ${p.noSnapshot.length} dead without a snapshot, ${p.staleFacts.length} stale facts, ${p.redirects.length} redirect proposals.`,
    "",
    "Files: moved.md, rotted.md, no-snapshot.md, stale-facts.md, redirects.txt, proposals.json.",
  ].join("\n");
  files["proposals.json"] = JSON.stringify(p, null, 2);
  for (const [name, text] of Object.entries(files)) {
    await writeFile(join(dir, name), `${text}\n`);
  }
  return Object.keys(files).map((f) => join(dir, f));
}
