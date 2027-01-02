// pnpm links <command> [options]
//
//   scan     new archive records for the external links and videos on the live site
//   cdx      Wayback snapshots for records without one (--limit, --gap ms)
//   save     Save Page Now for live records with no capture, under the daily cap
//   check    lychee and oEmbed over every record, writes dead, blocked and alive transitions
//   daily    scan, cdx, save and check in turn, the scheduled job
//   weekly   the proposal file set in .cache/links/weekly/<date>/, no content changes
//
// Options: --site <address> (the live site without it), --all (scan every page
// and not only those changed since the last scan), --content content,
// --state .cache/links, --today YYYY-MM-DD, --dry-run (no record written), --lychee <binary>, --out <dir>,
// --lanes <1-3> (parallel CDX clients, one stays clear of 429s), --no-lychee and --no-videos (check one half),
// --not-found <json> (404 counts as [{path, count}]), --slice <n>.
//
// Records live in content/data/archive/, volatile counts in the state dir.
// See docs/upkeep.md, and src/links/.

import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { contentRoot as defaultContentRoot } from "../../src/content-root";
import { readArchive } from "../../src/links/archive";
import { liveSite } from "../lib/live-site";
import { lookupSnapshots } from "./cdx";
import {
  applyTransitions,
  type CheckResult,
  checkVideos,
  foldResults,
  oembedEndpoint,
  runLychee,
} from "./check";
import { Polite } from "./lib/http";
import { defaultStateDir, loadState, saveState, utcDay } from "./lib/state";
import { livePages } from "./live";
import { savePages, spnConfig } from "./save";
import { recordDates, scanSite, syncRecords } from "./scan";
import { weeklyPass, writeProposals } from "./weekly";

const dayBefore = (day: string, days: number) =>
  utcDay(new Date(Date.parse(day) - days * 86_400_000));

const commands = ["scan", "cdx", "save", "check", "daily", "weekly"] as const;

export async function main(argv: string[]): Promise<void> {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      site: { type: "string", default: liveSite },
      all: { type: "boolean", default: false },
      content: { type: "string" },
      state: { type: "string", default: defaultStateDir },
      today: { type: "string" },
      "dry-run": { type: "boolean", default: false },
      limit: { type: "string" },
      gap: { type: "string" },
      lanes: { type: "string" },
      "no-lychee": { type: "boolean", default: false },
      lychee: { type: "string" },
      out: { type: "string" },
      "not-found": { type: "string" },
      slice: { type: "string", default: "150" },
      "no-videos": { type: "boolean", default: false },
    },
  });
  const command = positionals[0] as (typeof commands)[number] | undefined;
  if (!command || !commands.includes(command)) {
    throw new Error(`usage: pnpm links <${commands.join("|")}> [options]`);
  }
  const root = values.content ? resolve(values.content) : defaultContentRoot();
  const { site } = values;
  const stateDir = resolve(values.state);
  const today = values.today ?? utcDay();
  const dryRun = values["dry-run"];
  const log = (line: string) => console.log(line);
  const records = await readArchive(root);
  const state = await loadState(stateDir);
  const save = () => saveState(stateDir, state);
  const number = (v: string | undefined, d: number) => (v === undefined ? d : Number(v));

  const scan = async () => {
    const lanes = Array.from({ length: 12 }, () => new Polite({ gapMs: 150, retries: 2 }));
    // A page is dated by the day it changed, and the deploy can come a day later.
    const since = state.scanned && !values.all ? dayBefore(state.scanned, 2) : undefined;
    const found = await scanSite(site, lanes, { since, log });
    await syncRecords(root, records, found, await recordDates(root), { dryRun, log });
    state.scanned = today;
    await save();
  };
  const cdx = async (limit: number) => {
    const lanes = Math.min(3, Math.max(1, number(values.lanes, 1)));
    const http = Array.from(
      { length: lanes },
      () => new Polite({ gapMs: number(values.gap, 1500) }),
    );
    await lookupSnapshots({
      contentRoot: root,
      records,
      state,
      http,
      today,
      limit,
      dryRun,
      log,
      progress: save,
    });
    await save();
  };
  const spn = async () => {
    await savePages({
      records,
      state,
      http: new Polite({ gapMs: 10_000, retries: 2 }),
      today,
      config: spnConfig(),
      dryRun,
      log,
    });
    await save();
  };
  const check = async () => {
    const all = [...records.values()].filter((r) => r.origin === "auto").map((r) => r.url);
    const videos = all.filter((u) => oembedEndpoint(u));
    const pages = all.filter((u) => !oembedEndpoint(u));
    const results = new Map<string, CheckResult>();
    if (pages.length && !values["no-lychee"]) {
      for (const [url, r] of await runLychee(pages, {
        workDir: resolve(stateDir, "lychee"),
        binary: values.lychee,
      })) {
        results.set(url, r);
      }
    }
    if (!values["no-videos"] && videos.length) {
      for (const [url, r] of await checkVideos(videos, new Polite({ gapMs: 250 }), log)) {
        results.set(url, r);
      }
    }
    const transitions = foldResults(records, state, results, today);
    const written = await applyTransitions(root, records, transitions, today, { dryRun });
    const by = (to: string) => transitions.filter((t) => t.to === to).length;
    log(
      `check: ${results.size} results, ${written} records changed (${by("alive")} alive, ${by("dead")} dead, ${by("blocked")} blocked)`,
    );
    await save();
  };

  switch (command) {
    case "scan":
      await scan();
      break;
    case "cdx":
      await cdx(number(values.limit, 500));
      break;
    case "save":
      await spn();
      break;
    case "check":
      await check();
      break;
    case "daily":
      await scan();
      await cdx(number(values.limit, 300));
      await spn();
      await check();
      break;
    case "weekly": {
      const pages = (await livePages(site, new Polite({ gapMs: 150 }))).map((p) => p.path);
      const proposals = await weeklyPass({
        contentRoot: root,
        pages,
        publicDir: resolve("public"),
        records,
        today,
        web: Array.from(
          { length: 10 },
          () => new Polite({ gapMs: 300, retries: 1, timeoutMs: 15_000 }),
        ),
        wayback: new Polite({ gapMs: 1500, retries: 1, timeoutMs: 15_000, maxWaitMs: 30_000 }),
        github: new Polite({ gapMs: 1000, retries: 1 }),
        slice: number(values.slice, 150),
        notFoundFile: values["not-found"],
        log,
      });
      const files = await writeProposals(
        resolve(values.out ?? resolve(stateDir, "weekly", today)),
        proposals,
      );
      log(
        `weekly: ${proposals.looked} records looked at, proposals in ${files[0]?.replace(/\/[^/]+$/, "")}`,
      );
      break;
    }
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main(process.argv.slice(2)).catch((error) => {
    console.error((error as Error).message);
    process.exit(1);
  });
}
