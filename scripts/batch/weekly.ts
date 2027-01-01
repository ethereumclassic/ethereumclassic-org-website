// pnpm weekly --out <dir> [--limit 30]
// The weekly round of changes a person has to read. It collects links from the
// sources nobody vouches for, tags news and works moved and rotted links with
// the model named in the environment (scripts/lib/llm.ts), then writes
// changes.patch, message.txt, body.md and failed.txt to <dir> for publish.ts
// and the pull request. Nothing is committed. See docs/upkeep.md.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { parse } from "yaml";
import { formatIssue, scanIndex } from "../../src/graph/index-scan";
import { validateContent } from "../../src/graph/validate";
import { locales } from "../../src/i18n/locales";
import { runJob } from "../agent/run";
import { readText } from "../agent/work";
import { readLock, stampPage, writeLock } from "../i18n/lock";
import { pageStatus, readEnglish } from "../i18n/status";
import { configFromEnv, type Env } from "../lib/llm";
import { main as links } from "../links/index";
import type { WeeklyProposals } from "../links/weekly";
import { today } from "./context";
import { changedPaths, writePatch } from "./git";
import { runBatch } from "./run";

/** What the weekly pull request holds. docs/upkeep.md lists the same steps. */
export const weeklySteps = ["news", "tag-news", "links"] as const;

const maxBody = 60_000;

/** As code, so a title from another site can't mention anyone or close an issue. */
export const quoted = (text: string) => `\`${text.replace(/\s+/g, " ").replace(/`/g, "'")}\``;

const fenced = (text: string) => `\`\`\`\`text\n${text.replace(/`{3,}/g, "'''").trim()}\n\`\`\`\``;

export interface WeeklyReport {
  news: { file: string; title: string; url: string; summary?: string }[];
  tagged: number;
  hidden: { item: string; reason: string }[];
  links?: string;
  proposals?: WeeklyProposals;
  failed: string[];
}

export function pullRequestBody(report: WeeklyReport): string {
  const out = ["Made by the weekly job. Nothing here is on the site until this is merged.", ""];
  const section = (title: string, lines: string[]) => {
    if (lines.length) out.push(`## ${title}`, "", ...lines, "");
  };
  section(
    "New Links",
    report.news.length
      ? [
          "Merging publishes these. To turn one down, set its `status` to `pending` in this pull request, and it stays off the site and is not offered again.",
          "",
          ...report.news.map(
            (n) => `- ${quoted(n.title)}${n.summary ? `, ${quoted(n.summary)}` : ""} <${n.url}>`,
          ),
        ]
      : [],
  );
  section(
    "Hidden by the Model",
    report.hidden.map((h) => `- ${quoted(h.item)}, ${quoted(h.reason)}`),
  );
  if (report.tagged) section("Tags", [`${report.tagged} older links got a summary or entity ids.`]);
  if (report.links) section("External Links", [fenced(report.links)]);
  const p = report.proposals;
  if (p) {
    section(
      "Old Addresses People Still Ask For",
      p.redirects
        .slice(0, 20)
        .map((r) => `- ${quoted(r.path)}, ${r.count} hits${r.to ? `, maybe ${quoted(r.to)}` : ""}`),
    );
    section(
      "Facts Older Than a Year",
      p.staleFacts.slice(0, 20).map((f) => `- ${quoted(f.file)}, ${f.date}`),
    );
  }
  section(
    "What Failed",
    report.failed.map((line) => `- ${quoted(line)}`),
  );
  const body = `${out.join("\n").trim()}\n`;
  return body.length > maxBody ? `${body.slice(0, maxBody)}\n\nCut for length.\n` : body;
}

const codes = locales.filter((l) => l.code !== "en").map((l) => l.code);

async function statuses(repo: string, root: string) {
  const english = await readEnglish({ cwd: repo, root, index: await scanIndex(root) });
  return Promise.all(
    codes.map(async (locale) => {
      const lock = await readLock(repo, locale);
      const { pages } = await pageStatus({ cwd: repo, root, english, locale, lock });
      return { locale, lock, pages };
    }),
  );
}

const freshTargets = async (repo: string, root: string) =>
  new Set(
    (await statuses(repo, root)).flatMap(({ pages }) =>
      pages.filter((p) => p.state === "fresh").map((p) => p.target),
    ),
  );

/** A moved address changes in every language at once, so those translations still match. */
async function stampMoved(
  repo: string,
  root: string,
  fresh: ReadonlySet<string>,
  changed: ReadonlySet<string>,
): Promise<void> {
  for (const { locale, lock, pages } of await statuses(repo, root)) {
    const moved = pages.filter(
      (p) => p.state === "stale" && fresh.has(p.target) && changed.has(p.target),
    );
    for (const page of moved) {
      lock.pages[page.key] = stampPage(lock.pages[page.key], page.english, {
        fields: Object.keys(page.english.fields),
        body: true,
      });
    }
    if (moved.length) await writeLock(repo, locale, lock);
  }
}

export async function runWeekly(options: {
  repo: string;
  out: string;
  limit: number;
  now?: Date;
  env?: Env;
  log?: (line: string) => void;
}): Promise<WeeklyReport> {
  const { repo, limit } = options;
  const env = options.env ?? process.env;
  const log = options.log ?? console.log;
  const now = options.now ?? new Date();
  const day = today(now);
  const root = join(repo, "content");
  const report: WeeklyReport = { news: [], tagged: 0, hidden: [], failed: [] };
  if ((await changedPaths(repo, ["content", "i18n"])).length) {
    throw new Error("content/ or i18n/ has uncommitted changes, the weekly job starts clean");
  }
  const step = async <T>(name: string, run: () => Promise<T>): Promise<T | undefined> => {
    try {
      return await run();
    } catch (error) {
      const line = `${name}: ${(error as Error).message}`;
      report.failed.push(line);
      log(`${line} (failed)`);
      return undefined;
    }
  };

  const fresh = await freshTargets(repo, root);
  await step("news", async () => {
    const batch = await runBatch({ repo, now, env, log, steps: ["news"], newsLimit: limit });
    report.failed.push(...batch.report.failed);
  });
  const added = new Set(await changedPaths(repo));

  const model = configFromEnv(env);
  if ("missing" in model) {
    report.failed.push(`no model, so nothing is tagged and no link is worked (${model.missing})`);
  } else {
    const errors: string[] = [];
    const settings = {
      cwd: repo,
      root,
      env,
      log: (line: string) => {
        log(line);
        if (/^[a-z-]+: .* failed, (?!\d+ model calls)/.test(line)) errors.push(line);
      },
    };
    const common = { api: true, force: true, limit: String(limit) };
    await step("tag-news", () => runJob("tag-news", common, settings));
    report.failed.push(...errors.splice(0));
    await step("weekly link pass", () =>
      links(["weekly", "--content", root, "--state", join(repo, ".cache/links"), "--today", day]),
    );
    const lastWeek = today(new Date(now.getTime() - 8 * 86_400_000));
    await step("links", async () => {
      await runJob("links", { ...common, since: lastWeek }, settings);
      report.links = (await readText(join(repo, ".agent/out/links.md"))) ?? undefined;
    });
    // A single dead page is an everyday answer. Several in a row is the model's key or quota.
    if (errors.length > limit / 2) report.failed.push(...errors.slice(0, 3));
  }
  const proposals = await readText(join(repo, ".cache/links/weekly", day, "proposals.json"));
  if (proposals) report.proposals = JSON.parse(proposals) as WeeklyProposals;

  const contentPaths = await changedPaths(repo);
  await stampMoved(repo, root, fresh, new Set(contentPaths));
  const validation = await validateContent(root);
  if (validation.errors.length) {
    throw new Error(
      `the weekly changes fail validation:\n${validation.errors.slice(0, 20).map(formatIssue).join("\n")}`,
    );
  }
  for (const file of contentPaths) {
    const text = await readFile(join(repo, file), "utf8").catch(() => undefined);
    if (text === undefined) continue;
    if (file.startsWith("content/feeds/hidden/")) {
      const data = parse(text) as { item: string; reason: string };
      report.hidden.push({ item: data.item, reason: data.reason });
    } else if (file.startsWith("content/news/")) {
      const data = parse(text) as { title: string; url: string; summary?: string };
      if (added.has(file)) report.news.push({ file, ...data });
      else report.tagged++;
    }
  }

  await mkdir(options.out, { recursive: true });
  const changed = await changedPaths(repo, ["content", "i18n"]);
  await writePatch(repo, changed, join(options.out, "changes.patch"));
  await writeFile(join(options.out, "message.txt"), `Weekly updates, ${day}\n`);
  await writeFile(join(options.out, "body.md"), pullRequestBody(report));
  await writeFile(
    join(options.out, "failed.txt"),
    report.failed.map((line) => `${line.replace(/\s+/g, " ")}\n`).join(""),
  );
  log(`weekly: ${changed.length} files changed, ${report.failed.length} failures`);
  return report;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { values } = parseArgs({
    options: { out: { type: "string" }, limit: { type: "string", default: "30" } },
  });
  const limit = Number(values.limit);
  if (!values.out || !Number.isInteger(limit) || limit < 1) {
    console.error("usage: pnpm weekly --out <dir> [--limit 30]");
    process.exit(1);
  }
  runWeekly({ repo: process.cwd(), out: resolve(values.out), limit })
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error instanceof Error ? error.message : error);
      process.exit(1);
    });
}
