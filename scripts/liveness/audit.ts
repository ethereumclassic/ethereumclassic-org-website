// The listing audit behind `pnpm liveness --audit`. It reads every project
// in content/wiki/projects that is not already retired, checks its homepage,
// app and explorer links and its RPC and explorer endpoints with check.ts,
// and puts each project in one class: alive, dead, closed (a shutdown
// notice, or a product that never worked), moved, dropped (the site runs
// but its ETC endpoint answers for another chain), browser (needs a browser
// to judge) or unsure. Every request is kept with its time in
// .cache/liveness/audit.json. Projects judged dead or closed are checked
// a second time at the end, and one that answers differently then turns
// unsure. A project still dead is asked once more from our server
// (remote.ts), and one that answers there turns unsure too. Each run is
// added to scripts/liveness/history.json (history.ts).

import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { splitFrontmatter } from "../../src/loaders/frontmatter";
import {
  checkExplorerApi,
  checkPage,
  checkPoolApi,
  checkRpc,
  expectedChainId,
  type Net,
  type UrlCheck,
  type Verdict,
} from "./check";
import { browserHeaders, dnsState, mapPool, siteOf } from "./fetch";
import { type History, type Observation, observe } from "./history";
import { type RemoteCheck, type RemoteProbe, remoteAnswers } from "./remote";
import { livenessDir } from "./types";

export type Role = "homepage" | "app" | "explorer" | "endpoint" | "rpc" | "api" | "root";

export interface RoleCheck extends UrlCheck {
  role: Role;
}

/** `closed` is dead for good, a shutdown notice or a product that never worked. */
export type ProjectClass = Verdict | "closed" | "unchecked";

export interface ProjectAudit {
  id: string;
  title: string;
  categories: string[];
  class: ProjectClass;
  reason: string;
  /** The primary link the class is about. */
  url?: string;
  /** The same link asked from our server, for a project that looked dead here. */
  remote?: RemoteCheck;
  /** The URL the primary link moved to. */
  newUrl?: string;
  /** Dead links on a project that is otherwise fine. */
  notes?: string[];
  checks: RoleCheck[];
  /** The second pass over a project the first judged dead. */
  recheck?: RoleCheck[];
}

export interface AuditFile {
  run: {
    startedAt: string;
    finishedAt: string;
    userAgent: string;
    concurrency: number;
    perHostGapMs: number;
    timeoutMs: number;
    /** The networks the run probed from. */
    networks?: string[];
  };
  /** Later runs over some projects only, merged into `projects`. */
  partialRuns?: { startedAt: string; finishedAt: string; networks?: string[]; ids: string[] }[];
  projects: Record<string, ProjectAudit>;
}

interface Endpoint {
  url: string;
  network?: string;
}

export interface Listing {
  id: string;
  title: string;
  categories: string[];
  lifecycle?: { status?: string };
  links: { kind: string; url: string }[];
  rpc: Endpoint[];
  explorers: Endpoint[];
}

const socialHosts =
  /(^|\.)(t\.me|telegram\.me|discord\.gg|discord\.com|discordapp\.com|twitter\.com|x\.com|youtube\.com|reddit\.com|facebook\.com|medium\.com|web\.archive\.org|archive\.org|apps\.apple\.com|play\.google\.com|chromewebstore\.google\.com|chrome\.google\.com|addons\.mozilla\.org)$/i;

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
};

export async function readListings(root: string): Promise<Listing[]> {
  const dir = join(root, "content/wiki/projects");
  const out: Listing[] = [];
  for (const id of (await readdir(dir)).sort()) {
    let raw: string;
    try {
      raw = await readFile(join(dir, id, "index.md"), "utf8");
    } catch {
      continue;
    }
    const { data } = splitFrontmatter(raw, id);
    const block = (name: string) =>
      ((data[name] as { endpoints?: Endpoint[] } | undefined)?.endpoints ?? []).filter(
        (e) => typeof e?.url === "string",
      );
    out.push({
      id,
      title: String(data.title ?? id),
      categories: (data.categories as string[]) ?? [],
      lifecycle: data.lifecycle as Listing["lifecycle"],
      links: ((data.links as Listing["links"]) ?? []).filter((l) => typeof l?.url === "string"),
      rpc: block("rpc"),
      explorers: block("explorer"),
    });
  }
  return out;
}

interface Planned {
  role: Role;
  url: string;
  expected?: string;
  /** Ask the explorer API next to the page too. */
  api?: boolean;
}

/**
 * What gets checked for one project, social and archive hosts left out. An
 * explorer project's own pages get the explorer API check as well.
 */
export function planChecks(listing: Listing): Planned[] {
  const out: Planned[] = [];
  const isExplorer = listing.categories.includes("explorer");
  const add = (p: Planned) => {
    if (!/^(https?|wss?):\/\//i.test(p.url)) return;
    if (p.role !== "rpc" && socialHosts.test(hostOf(p.url))) return;
    const same = out.find((o) => (o.role === "rpc") === (p.role === "rpc") && o.url === p.url);
    if (same) {
      if (p.api) same.api = true;
      return;
    }
    out.push(p);
  };
  const guess = (url: string) => (/mordor/i.test(url) ? "0x3f" : "0x3d");
  for (const kind of ["homepage", "app", "explorer"] as const)
    for (const l of listing.links.filter((x) => x.kind === kind))
      add({ role: kind, url: l.url, ...(isExplorer ? { api: true, expected: guess(l.url) } : {}) });
  for (const e of listing.explorers)
    add({
      role: "endpoint",
      url: e.url,
      api: true,
      expected: expectedChainId(e.network) ?? guess(e.url),
    });
  for (const e of listing.rpc)
    add({ role: "rpc", url: e.url, expected: expectedChainId(e.network) });
  return out;
}

const alivey = (v: Verdict) => v === "alive" || v === "browser" || v === "moved";

/**
 * One class for a project from its checks. `shared` holds the sites more
 * than one project links, such as etc.blockscout.com, which say nothing
 * about the project that links them.
 */
export function classifyProject(
  checks: readonly RoleCheck[],
  shared: ReadonlySet<string>,
): Pick<ProjectAudit, "class" | "reason" | "newUrl" | "notes" | "url"> {
  const web = checks.filter((c) => ["homepage", "app", "explorer", "endpoint"].includes(c.role));
  const apis = checks.filter((c) => c.role === "rpc" || c.role === "api");
  const primary =
    web.find((c) => c.role === "homepage") ??
    web.find((c) => c.role === "app") ??
    web.find((c) => c.role === "explorer") ??
    web[0] ??
    apis[0];
  if (!primary) return { class: "unchecked", reason: "no web link or endpoint to check" };
  // An RPC that answers is evidence wherever it lives, a page on a shared site is not.
  const own = (c: RoleCheck) =>
    c !== primary &&
    c.url !== primary.url &&
    (c.role === "rpc" || !shared.has(siteOf(hostOf(c.url))));
  const primarySite = siteOf(hostOf(primary.url));
  const apiAlive = apis.find(
    (c) =>
      c.verdict === "alive" &&
      (siteOf(hostOf(c.url)) === primarySite || !shared.has(siteOf(hostOf(c.url)))),
  );
  const dropped = apis.filter((c) => c.verdict === "dropped");
  const notes = checks
    .filter((c) => c !== primary && c.verdict === "dead" && c.role !== "root")
    .map((c) => `${c.role} ${c.url} ${c.reason}`);
  const withNotes = <T extends object>(x: T) =>
    notes.length ? { ...x, url: primary.url, notes } : { ...x, url: primary.url };
  const what = (c: RoleCheck) => `${c.role} ${c.url} ${c.reason}`;

  // A shutdown notice or a blank frame settles it, whatever else answers.
  if (primary.verdict === "dead" && primary.closed)
    return withNotes({ class: "closed", reason: what(primary) });
  if (primary.verdict === "dead") {
    const root = checks.find((c) => c.role === "root");
    if (root && alivey(root.verdict))
      return withNotes({
        class: "unsure",
        reason: `${what(primary)}, but the site root ${root.url} ${root.reason}`,
      });
    const other = checks.find(
      (c) => own(c) && c.role !== "root" && (alivey(c.verdict) || c.verdict === "dropped"),
    );
    if (other)
      return withNotes({ class: "unsure", reason: `${what(primary)}, but ${what(other)}` });
    const unsure = checks.find((c) => own(c) && c.role !== "root" && c.verdict === "unsure");
    if (unsure)
      return withNotes({ class: "unsure", reason: `${what(primary)}, and ${what(unsure)}` });
    return { class: "dead", reason: what(primary), url: primary.url };
  }
  if (dropped.length && !apiAlive && primary.verdict !== "unsure")
    return withNotes({ class: "dropped", reason: dropped.map(what).join(", ") });
  if (primary.verdict === "moved")
    return withNotes({ class: "moved", reason: what(primary), newUrl: primary.finalUrl });
  if ((primary.verdict === "browser" || primary.verdict === "unsure") && apiAlive)
    return withNotes({ class: "alive", reason: `${what(primary)}, and ${what(apiAlive)}` });
  if (primary.verdict === "dropped") return withNotes({ class: "dropped", reason: what(primary) });
  return withNotes({ class: primary.verdict, reason: what(primary) });
}

/** One request at a time per host, with a pause between them. */
export function politeFetch(gapMs: number, timeoutMs: number): Net["fetch"] {
  const queue = new Map<string, Promise<void>>();
  return (url, init) => {
    const host = hostOf(url);
    const before = queue.get(host) ?? Promise.resolve();
    let release = () => {};
    const mine = new Promise<void>((r) => {
      release = r;
    });
    queue.set(
      host,
      before.then(() => mine),
    );
    return before.then(async () => {
      try {
        return await fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
      } finally {
        setTimeout(release, gapMs);
      }
    });
  };
}

export interface AuditOptions {
  only?: Set<string>;
  /** Only projects in one of these categories. */
  categories?: Set<string>;
  concurrency?: number;
  perHostGapMs?: number;
  timeoutMs?: number;
  log?: (line: string) => void;
  net?: Net;
  /** The second network every dead project is asked from. */
  remote?: { network: string; probe: RemoteProbe };
}

export async function runAudit(root: string, options: AuditOptions = {}): Promise<AuditFile> {
  const concurrency = options.concurrency ?? 8;
  const perHostGapMs = options.perHostGapMs ?? 1_000;
  const timeoutMs = options.timeoutMs ?? 15_000;
  const net: Net = options.net ?? {
    fetch: politeFetch(perHostGapMs, timeoutMs),
    resolve: dnsState,
    now: () => new Date(),
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
    userAgent: browserHeaders["user-agent"],
    timeoutMs,
  };
  const startedAt = net.now().toISOString();
  const listings = (await readListings(root)).filter(
    (l) =>
      l.lifecycle?.status !== "retired" &&
      (!options.only || options.only.has(l.id)) &&
      (!options.categories || l.categories.some((c) => options.categories?.has(c))),
  );
  const plans = new Map(listings.map((l) => [l.id, planChecks(l)]));
  // A site linked from more than one project is evidence for none of them.
  const sitesBy = new Map<string, Set<string>>();
  for (const l of await readListings(root))
    for (const p of planChecks(l)) {
      const site = siteOf(hostOf(p.url));
      if (!sitesBy.has(site)) sitesBy.set(site, new Set());
      sitesBy.get(site)?.add(l.id);
    }
  const shared = new Set([...sitesBy].filter(([, ids]) => ids.size > 1).map(([s]) => s));

  const runChecks = async (listing: Listing, cache: Map<string, Promise<UrlCheck>>) => {
    const memo = (key: string, job: () => Promise<UrlCheck | undefined>) => {
      if (!cache.has(key))
        cache.set(
          key,
          job().then((r) => r ?? ({ verdict: "unsure" } as UrlCheck)),
        );
      return cache.get(key) as Promise<UrlCheck>;
    };
    const out: RoleCheck[] = [];
    for (const p of plans.get(listing.id) ?? []) {
      const check =
        p.role === "rpc"
          ? await memo(`rpc ${p.url}`, () => checkRpc(p.url, net, p.expected))
          : await memo(`page ${p.url}`, () => checkPage(p.url, net));
      out.push({ ...check, role: p.role });
      // No API to ask on a host that never answered at all.
      if (p.api && check.status !== undefined) {
        const api = await memo(
          `api ${p.url}`,
          async () => (await checkExplorerApi(p.url, net, p.expected)) ?? noApi(p.url),
        );
        if (api.reason !== "no API") out.push({ ...api, role: "api" });
      }
    }
    const primary = out.find((c) => c.role === "homepage") ?? out.find((c) => c.role === "app");
    if (primary && primary.verdict === "dead" && /HTTP 40[04]|HTTP 410/.test(primary.reason)) {
      const u = new URL(primary.url);
      if (u.pathname.replace(/\/+$/, "") !== "") {
        const r = await memo(`page ${u.origin}/`, () => checkPage(`${u.origin}/`, net));
        out.push({ ...r, role: "root" });
      }
    }
    if (
      listing.categories.includes("pool") &&
      primary &&
      primary.verdict !== "dead" &&
      primary.verdict !== "alive"
    ) {
      const api = await memo(
        `pool ${primary.url}`,
        async () => (await checkPoolApi(primary.url, net)) ?? noApi(primary.url),
      );
      if (api.reason !== "no API") out.push({ ...api, role: "api" });
    }
    return out;
  };
  const noApi = (url: string): UrlCheck => ({
    url,
    verdict: "unsure",
    reason: "no API",
    fetched: [],
  });

  const projects: Record<string, ProjectAudit> = {};
  const cache = new Map<string, Promise<UrlCheck>>();
  let done = 0;
  const busy = new Set<string>();
  const watch = setInterval(
    () => options.log?.(`audit: still on ${[...busy].join(", ")}`),
    120_000,
  );
  await mapPool(listings, concurrency, async (listing) => {
    busy.add(listing.id);
    const checks = await runChecks(listing, cache);
    busy.delete(listing.id);
    projects[listing.id] = {
      id: listing.id,
      title: listing.title,
      categories: listing.categories,
      ...classifyProject(checks, shared),
      checks,
    };
    if (++done % 25 === 0) options.log?.(`audit: ${done} of ${listings.length}`);
  });
  clearInterval(watch);
  // A second look at everything judged dead or closed, with nothing cached.
  const gone = (l: Listing) => ["dead", "closed"].includes(projects[l.id]?.class ?? "");
  const dead = listings.filter(gone);
  options.log?.(`audit: rechecking ${dead.length} dead or closed`);
  const fresh = new Map<string, Promise<UrlCheck>>();
  await mapPool(dead, concurrency, async (listing) => {
    const checks = await runChecks(listing, fresh);
    const again = classifyProject(checks, shared);
    const first = projects[listing.id] as ProjectAudit;
    first.recheck = checks;
    if (again.class !== first.class) {
      const was = first.class;
      first.class = "unsure";
      first.reason = `${was} on the first pass (${first.reason}), ${again.class} on the recheck (${again.reason})`;
    }
  });
  // A third look from another network, since some sites block ours.
  const remote = options.remote;
  if (remote) {
    const still = listings.filter((l) => projects[l.id]?.class === "dead");
    options.log?.(`audit: asking ${still.length} dead from ${remote.network}`);
    await mapPool(still, Math.min(concurrency, 4), async (listing) => {
      const p = projects[listing.id] as ProjectAudit;
      if (!p.url) return;
      p.remote = await remote.probe(p.url);
      Object.assign(p, remoteVerdict(p));
    });
  }
  const networks = [localNetwork, ...(remote ? [remote.network] : [])];
  return {
    run: {
      startedAt,
      finishedAt: net.now().toISOString(),
      userAgent: net.userAgent,
      concurrency,
      perHostGapMs,
      timeoutMs,
      networks,
    },
    projects,
  };
}

/** The name the history gives the network the audit itself runs on. */
export const localNetwork = "local";

/** Reasons only a page's content gives, which a status from elsewhere cannot overturn. */
const contentReason =
  /parked|marketplace|placeholder|hosting default|maintenance|no visible content|frames/;

/**
 * A dead project after the second network. Nothing to overturn when the
 * reason is the page's content, unsure when the server could not be asked
 * or the site answers there.
 */
/** What the second network saw, as a predicate. */
export function remoteSaw(r: RemoteCheck): string {
  const at = r.finalUrl && r.finalUrl !== r.url ? ` at ${r.finalUrl}` : "";
  if (!r.status) return `curl fails (${r.error ?? "no answer"})`;
  if (r.error) return `curl gets HTTP ${r.status}${at} and then fails (${r.error})`;
  return `it answers HTTP ${r.status}${at}`;
}

export function remoteVerdict(p: ProjectAudit): Pick<ProjectAudit, "class" | "reason"> {
  const r = p.remote;
  if (p.class !== "dead" || !r || contentReason.test(p.reason))
    return { class: p.class, reason: p.reason };
  if (r.failed)
    return {
      class: "unsure",
      reason: `${p.reason}, and ${r.network} could not be asked (${r.error ?? "no answer"})`,
    };
  if (remoteAnswers(r))
    return {
      class: "unsure",
      reason: `${p.reason}, but from ${r.network} ${remoteSaw(r)}`,
    };
  return {
    class: "dead",
    reason: `${p.reason}, and from ${r.network} ${remoteSaw(r)}`,
  };
}

/** Where a project stands on one run, for the history. */
function observations(p: ProjectAudit, on: string): Observation[] {
  const primary = p.checks.find((c) => c.url === p.url);
  const local: Observation["state"] = ["alive", "moved", "browser", "dropped"].includes(p.class)
    ? "up"
    : p.class === "dead" || p.class === "closed" || primary?.verdict === "dead"
      ? "down"
      : "unknown";
  const out: Observation[] = [
    { on, network: localNetwork, state: local, detail: primary?.reason ?? p.reason },
  ];
  const r = p.remote;
  if (r)
    out.push({
      on,
      network: r.network,
      // An answer there says nothing against a parked or maintenance page, which it serves too.
      state: r.failed
        ? "unknown"
        : remoteAnswers(r) && !(local === "down" && contentReason.test(p.reason))
          ? "up"
          : "down",
      detail: r.failed ? (r.error ?? "not asked") : remoteSaw(r),
    });
  return out;
}

/**
 * Adds a run to the history. A project gets an entry once its primary
 * link is seen down, and keeps it after it comes back, with lastSeenUp.
 */
export function recordHistory(history: History, audit: AuditFile): void {
  const on = audit.run.startedAt.slice(0, 10);
  history.updatedAt = on;
  for (const n of audit.run.networks ?? [localNetwork])
    history.networks[n] ??=
      n === localNetwork ? "the machine the audit runs on, Node fetch" : "curl over ssh, read only";
  for (const p of Object.values(audit.projects)) {
    if (!p.url || p.class === "unchecked") continue;
    const seen = observations(p, on);
    const known = history.projects[p.id]?.[p.url];
    if (!known && !seen.some((s) => s.state === "down")) continue;
    observe(history, p.id, p.url, seen, {
      reason: p.checks.find((c) => c.url === p.url)?.reason ?? p.reason,
      closed: p.class === "closed",
    });
  }
}

/** A run over some projects folded into the last full run. */
export function mergeAudit(full: AuditFile, partial: AuditFile): AuditFile {
  return {
    run: full.run,
    partialRuns: [
      ...(full.partialRuns ?? []),
      {
        startedAt: partial.run.startedAt,
        finishedAt: partial.run.finishedAt,
        ...(partial.run.networks ? { networks: partial.run.networks } : {}),
        ids: Object.keys(partial.projects).sort(),
      },
    ],
    projects: { ...full.projects, ...partial.projects },
  };
}

export async function writeAudit(root: string, audit: AuditFile): Promise<string> {
  const file = join(root, livenessDir, "audit.json");
  await mkdir(join(root, livenessDir), { recursive: true });
  const sorted = Object.fromEntries(
    Object.entries(audit.projects).sort(([a], [b]) => a.localeCompare(b)),
  );
  await writeFile(file, `${JSON.stringify({ ...audit, projects: sorted }, null, 2)}\n`);
  return file;
}
