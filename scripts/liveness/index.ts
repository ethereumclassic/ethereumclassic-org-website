// pnpm liveness --videos [--apply [--skip <file,file>]]
// pnpm liveness --audit [--only <id,id>] [--category <c,c>] [--concurrency N] [--local-only] [--apply [--skip <id,id>]]
//
// --audit checks every listed project in content/wiki/projects the way a
// person would see it (check.ts, audit.ts), asks every project still dead
// again from a second network (remote.ts, a server named by
// NEOCLASSIC_PROBE_HOST, or --local-only to go without), and writes
// .cache/liveness/audit.json with every request and its time. A run
// narrowed by --only or --category is merged into the last full one. Each
// run is added to scripts/liveness/history.json (history.ts). It prints
// each project that is not plainly alive with its class and evidence.
//
// --apply then applies the retirement policy. A closed
// project (shutdown notice, never worked) is retired at once. A dead one is
// retired only when our own probes or the Wayback Machine show it down for
// two months, otherwise it stays listed with its firstSeenDown on record
// for a later run. Retiring writes the retired treatment into its index.md
// (apply.ts) and marks its homepage's archive record dead or rotted with
// the Wayback capture closest to the day it was first cited. --apply
// without --audit reads the last audit.json. --skip leaves out projects a
// person judged not clear-cut.
//
// --audit and --apply also check every video in content/videos (videos.ts)
// into .cache/liveness/videos.json and apply the same policy to them,
// a video its provider reports removed, private or with its channel closed
// retired at once, one that only refuses embedding after two months.
// --videos does the videos alone, checking them unless --apply is given
// without --audit. A run whose answers look like a consent or bot page
// applies nothing.

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { archiveKey, readArchive } from "../../src/links/archive";
import { repoRoot } from "../lib/root";
import { Polite, userAgent } from "../links/lib/http";
import { policyRetirement, retire } from "./apply";
import { archiveRetired } from "./archive";
import {
  type AuditFile,
  localNetwork,
  mergeAudit,
  recordHistory,
  runAudit,
  writeAudit,
} from "./audit";
import { askWayback, decide, observe, readHistory, writeHistory } from "./history";
import { remoteFromEnv, sshCurl } from "./remote";
import { livenessDir, type Probe } from "./types";
import {
  applyVideos,
  auditVideos,
  type Get,
  readVideoAudit,
  readVideos,
  recordVideoHistory,
  untrusted,
  type VideoAudit,
  writeVideoAudit,
} from "./videos";

const { values } = parseArgs({
  options: {
    only: { type: "string" },
    skip: { type: "string" },
    audit: { type: "boolean", default: false },
    apply: { type: "boolean", default: false },
    "local-only": { type: "boolean", default: false },
    concurrency: { type: "string", default: "4" },
    category: { type: "string" },
    videos: { type: "boolean", default: false },
  },
});

/** The video checks, many side by side, each request with a timeout. */
const videoGet: Get = (url, init) =>
  fetch(url, {
    headers: { "user-agent": userAgent, ...(init?.headers ?? {}) },
    signal: AbortSignal.timeout(30_000),
  });

/** Checks the videos (unless only applying), then applies the policy with --apply. */
async function runVideos(options: { check: boolean; apply: boolean }) {
  const videos = await readVideos(repoRoot);
  let audit: VideoAudit;
  if (options.check) {
    audit = await auditVideos(videos, {
      get: videoGet,
      concurrency: Number(values.concurrency),
      log: (line) => console.log(line),
    });
    console.log(`videos: wrote ${await writeVideoAudit(repoRoot, audit)}`);
  } else {
    audit = await readVideoAudit(repoRoot);
  }
  const checks = Object.values(audit.videos);
  const counts = new Map<string, number>();
  for (const c of checks) {
    const k = c.reason ? `${c.state} ${c.reason}` : c.state;
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  console.log(`videos: ${[...counts].map(([k, v]) => `${k} ${v}`).join(", ")}`);
  for (const v of videos) {
    if (v.lifecycle && audit.videos[v.file]?.state === "up")
      console.log(`back    video ${v.file} plays again, lift its lifecycle by hand`);
  }
  const distrust = untrusted(audit);
  if (distrust) {
    console.log(`videos: not trusted, ${distrust}, nothing recorded or applied`);
    return;
  }
  const history = await readHistory(repoRoot);
  if (options.check) recordVideoHistory(history, audit, videos);
  if (options.apply) {
    const wayback = new Polite({ gapMs: 1_500, retries: 3, timeoutMs: 60_000 });
    const result = await applyVideos(repoRoot, audit, videos, history, {
      get: (url) => wayback.get(url),
      skip: new Set(values.skip?.split(",") ?? []),
      log: (line) => console.log(line),
    });
    console.log(
      `videos: ${result.retired.length} retired, ${result.held.length} held, ${result.channels} channel links written, ${result.archived} archive records written`,
    );
  }
  console.log(`history: wrote ${await writeHistory(repoRoot, history)}`);
}

const only = values.only ? new Set(values.only.split(",")) : undefined;
const auditFile = join(repoRoot, livenessDir, "audit.json");
const readAudit = async () => JSON.parse(await readFile(auditFile, "utf8")) as AuditFile;

if (values.videos) {
  await runVideos({ check: values.audit || !values.apply, apply: values.apply });
} else if (values.audit || values.apply) {
  let audit: AuditFile;
  const history = await readHistory(repoRoot);
  if (values.audit) {
    const remote = values["local-only"] ? undefined : remoteFromEnv();
    if (!remote && !values["local-only"])
      throw new Error(
        "liveness: set NEOCLASSIC_PROBE_HOST to a server on another network, or pass --local-only",
      );
    const fresh = await runAudit(repoRoot, {
      ...(only ? { only } : {}),
      ...(values.category ? { categories: new Set(values.category.split(",")) } : {}),
      concurrency: Number(values.concurrency),
      log: (line) => console.log(line),
      ...(remote ? { remote: { network: remote.network, probe: sshCurl(remote) } } : {}),
    });
    recordHistory(history, fresh);
    const partial = Boolean(only || values.category);
    const full = partial ? await readAudit().catch(() => undefined) : undefined;
    audit = full ? mergeAudit(full, fresh) : fresh;
    console.log(`audit: wrote ${await writeAudit(repoRoot, audit)}`);
    if (partial) audit = fresh;
    console.log(`history: wrote ${await writeHistory(repoRoot, history)}`);
  } else {
    audit = await readAudit();
  }
  const counts = new Map<string, number>();
  for (const p of Object.values(audit.projects)) {
    counts.set(p.class, (counts.get(p.class) ?? 0) + 1);
    if (p.class === "alive" || p.class === "unchecked") continue;
    console.log(
      `${p.class.padEnd(8)} ${p.id}${p.newUrl ? ` -> ${p.newUrl}` : ""}\n    ${p.reason}`,
    );
  }
  console.log([...counts.entries()].map(([k, v]) => `${k} ${v}`).join(", "));
  if (values.apply) {
    const skip = new Set(values.skip?.split(",") ?? []);
    const date = audit.run.startedAt.slice(0, 10);
    const gone = Object.values(audit.projects).filter(
      (p) =>
        (p.class === "dead" || p.class === "closed") &&
        !skip.has(p.id) &&
        (!only || only.has(p.id)),
    );
    const records = await readArchive(join(repoRoot, "content"));
    // One request at a time to the Wayback Machine, backing off on 429.
    const cdx = new Polite({ gapMs: 3_000, retries: 5, backoffMs: 10_000, timeoutMs: 60_000 });
    const links = [];
    for (const p of gone) {
      const primary = p.checks.find((c) => c.url === p.url) ?? p.checks[0];
      if (!primary) continue;
      const url = primary.url;
      if (!history.projects[p.id]?.[url])
        observe(history, p.id, url, [
          { on: date, network: localNetwork, state: "down", detail: primary.reason },
        ]);
      const entry = history.projects[p.id]?.[url];
      const decision = await decide({
        closed: p.class === "closed",
        entry,
        today: date,
        wayback: async () => {
          try {
            const finding = await askWayback((u) => cdx.get(u), url, date);
            if (entry) entry.wayback = finding;
            return finding;
          } catch (error) {
            console.log(`wayback: ${p.id} ${url} failed, ${(error as Error).message}`);
            return undefined;
          }
        },
      });
      if (decision.action === "hold") {
        console.log(`held    ${p.id}, ${decision.why}`);
        continue;
      }
      await retire(
        repoRoot,
        policyRetirement({ id: p.id, url, reason: primary.reason }, decision, entry, date),
      );
      const probe: Probe = {
        checkedOn: date,
        page: {
          url,
          ...(primary.status ? { status: primary.status } : {}),
          ...(/resolve|DNS/.test(primary.reason) ? { dns: "nxdomain" } : {}),
          ...(primary.status === undefined && !/resolve|DNS/.test(primary.reason)
            ? { error: primary.reason }
            : {}),
        },
        repos: [],
        signals: [],
        suggestion: "retired",
      };
      const citedAt = records.get(archiveKey(url))?.citedAt;
      links.push({ id: p.id, url, probe, ...(citedAt ? { since: citedAt } : {}) });
      console.log(`retired ${p.id} (${decision.kind} since ${decision.since}), ${decision.why}`);
    }
    console.log(`history: wrote ${await writeHistory(repoRoot, history)}`);
    const result = await archiveRetired(repoRoot, links, {
      today: date,
      log: (line) => console.log(line),
    });
    console.log(
      `archive: ${result.written} records written, ${result.found} with a snapshot, ${result.none} without`,
    );
  }
  // A run narrowed to some projects leaves the videos alone.
  if (!only && !values.category) await runVideos({ check: values.audit, apply: values.apply });
} else {
  throw new Error("liveness: pass --audit, --apply or --videos");
}
