// pnpm i18n status [--locale <a,b>] [--verbose] [--json] [--fail]
//   Where each locale stands against the English, pages and interface
//   strings, unit by unit. --fail exits 1 on anything stale, unlocked or
//   orphaned.
// pnpm i18n adopt [--locale <a,b>] [--trust]
//   Lock translations written before the lock, from the English at each
//   translation's last commit. See adopt.ts.
// pnpm i18n stamp --locale <a,b|all> [--pages <path or id,...>] [--strings <key prefix,...>]
//   Take the English as it is now as the source of those translations, for
//   an English edit that needs no new translation or a translation fixed by
//   hand.
//
// The lock is i18n/<locale>.lock.json (lock.ts). The translate and strings
// agent jobs read it to list only what needs work, and stamp it when their
// check passes. NEOCLASSIC_CONTENT picks another content root.

import { resolve } from "node:path";
import { contentRoot } from "../../src/content-root";
import { scanIndex } from "../../src/graph/index-scan";
import { locales } from "../../src/i18n/locales";
import { splitFrontmatter } from "../../src/loaders/frontmatter";
import { parseArgs } from "../agent/index";
import type { Options } from "../agent/job";
import { projectPath, readText } from "../agent/work";
import { adoptPages, adoptStrings } from "./adopt";
import { readLock, stampPage, writeLock } from "./lock";
import {
  type PageReport,
  pageStatus,
  readEnglish,
  type StringReport,
  shown,
  stringStatus,
} from "./status";

const translatable = locales.filter((l) => l.code !== "en").map((l) => l.code);

function localesOf(options: Options, required = false): string[] {
  const raw = options.locale;
  if (raw === undefined || raw === true || raw === "all") {
    if (required && raw === undefined)
      throw new Error("stamp needs --locale <code>, or --locale all");
    return translatable;
  }
  const codes = String(raw)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  for (const code of codes)
    if (!translatable.includes(code))
      throw new Error(
        `"${code}" is not a locale to translate into. Locales: ${translatable.join(", ")}`,
      );
  return codes;
}

const list = (options: Options, key: string) =>
  typeof options[key] === "string"
    ? String(options[key])
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

const count = <T>(items: T[], state: (item: T) => string) => {
  const out: Record<string, number> = {};
  for (const item of items) out[state(item)] = (out[state(item)] ?? 0) + 1;
  return out;
};

function summaryRow(locale: string, pages: PageReport, strings: StringReport): string {
  const p = count(pages.pages, (x) => x.state);
  const s = count(strings.strings, (x) => x.state);
  const cell = (n: number | undefined) => String(n ?? 0).padStart(5);
  return [
    locale.padEnd(7),
    cell(p.fresh),
    cell(p.stale),
    cell(p.unlocked),
    cell(p.partial),
    cell(p.human),
    cell(pages.orphanFiles.length),
    "  |",
    cell(s.fresh),
    cell(s.stale),
    cell(s.unlocked),
    cell(s.missing),
    cell(strings.orphans.length),
  ].join("");
}

function details(
  locale: string,
  pages: PageReport,
  strings: StringReport,
  log: (l: string) => void,
) {
  const work = (states: string[]) => pages.pages.filter((p) => states.includes(p.state));
  for (const page of work(["stale", "unlocked", "partial"])) {
    const units = Object.entries(page.units)
      .filter(([, state]) => state !== "fresh")
      .map(
        ([unit, state]) =>
          `${unit} ${state}${unit === "body" && page.parts ? ` (parts ${page.parts.join(", ")})` : ""}`,
      );
    log(`  ${page.state.padEnd(8)} ${page.target}  ${units.join(", ")}`);
  }
  for (const page of pages.pages.filter((p) => p.humanStale))
    log(`  human    ${page.target}  English changed, left for a person`);
  for (const file of pages.orphanFiles) log(`  orphan   ${file}  no English page beside it`);
  for (const key of pages.orphanLocks) log(`  orphan   lock entry ${key}`);
  for (const s of strings.strings.filter((x) => x.state === "stale" || x.state === "unlocked"))
    log(`  ${s.state.padEnd(8)} ${s.key}  ${shown(s.english, 80)}`);
  const missing = strings.strings.filter((x) => x.state === "missing");
  if (missing.length)
    log(
      `  missing  ${missing.length} strings, ${missing
        .slice(0, 6)
        .map((s) => s.key)
        .join(", ")}${missing.length > 6 ? ", ..." : ""}`,
    );
  for (const o of strings.orphans)
    log(`  orphan   ${o.key} in ${o.file}, the English has no such key`);
  for (const key of strings.orphanLocks) log(`  orphan   lock entry ${key}`);
  const stalePages = work(["stale"]).length;
  const staleStrings = strings.strings.filter(
    (x) => x.state === "stale" || x.state === "missing",
  ).length;
  if (stalePages) log(`  next: pnpm agent translate --locale ${locale}`);
  if (staleStrings) log(`  next: pnpm agent strings --locale ${locale}`);
}

export async function main(argv: readonly string[], cwd = process.cwd()): Promise<number> {
  const { positional, options } = parseArgs(argv);
  const command = positional[0] ?? "status";
  const root = resolve(cwd, contentRoot());
  const english = await readEnglish({ cwd, root, index: await scanIndex(root) });
  const log = (line: string) => console.log(line);
  const translated = async (target: string) =>
    splitFrontmatter((await readText(resolve(cwd, target))) ?? "", target);

  if (command === "status") {
    const json: Record<string, unknown> = {};
    let problems = 0;
    if (!options.json) {
      log("locale   ---------------- pages ----------------  |  ------------ strings ------------");
      log("         fresh stale unlck partl human orphn  |  fresh stale unlck missg orphn");
    }
    for (const locale of localesOf(options)) {
      const lock = await readLock(cwd, locale);
      const pages = await pageStatus({ cwd, root, english, locale, lock });
      const strings = stringStatus(locale, lock);
      problems +=
        pages.pages.filter((p) => p.state === "stale" || p.state === "unlocked").length +
        pages.orphanFiles.length +
        strings.strings.filter((s) => s.state === "stale" || s.state === "unlocked").length +
        strings.orphans.length;
      if (options.json) {
        json[locale] = {
          pages: pages.pages
            .filter((p) => p.state !== "missing")
            .map(({ english: _english, ...p }) => p),
          orphanFiles: pages.orphanFiles,
          orphanLocks: pages.orphanLocks,
          strings: strings.strings
            .filter((s) => s.state !== "fresh")
            .map(({ english: _e, current: _c, ...s }) => s),
          stringOrphans: strings.orphans,
        };
        continue;
      }
      log(summaryRow(locale, pages, strings));
      if (options.verbose) details(locale, pages, strings, log);
    }
    if (options.json) log(JSON.stringify(json, null, 2));
    else if (!options.verbose)
      log("\nUntranslated pages are not counted. --verbose --locale <code> lists each unit.");
    return options.fail && problems ? 1 : 0;
  }

  if (command === "adopt") {
    for (const locale of localesOf(options)) {
      const lock = await readLock(cwd, locale);
      const pages = await pageStatus({ cwd, root, english, locale, lock });
      const strings = stringStatus(locale, lock);
      const locked = await adoptPages({
        cwd,
        rootRel: projectPath(root, cwd),
        report: pages,
        lock,
        translated,
      });
      const result = await adoptStrings({
        cwd,
        report: strings,
        lock,
        trust: options.trust === true,
      });
      await writeLock(cwd, locale, lock);
      log(`${locale}: ${locked} pages and ${result.locked} strings locked`);
      for (const file of result.skipped)
        log(
          `  ${file}: the English strings changed after it was committed, check it and rerun with --trust`,
        );
    }
    return 0;
  }

  if (command === "stamp") {
    const pagesWanted = list(options, "pages");
    const prefixes = list(options, "strings");
    if (!pagesWanted.length && !prefixes.length)
      throw new Error("stamp needs --pages or --strings");
    for (const locale of localesOf(options, true)) {
      const lock = await readLock(cwd, locale);
      let pages = 0;
      let strings = 0;
      if (pagesWanted.length) {
        const report = await pageStatus({ cwd, root, english, locale, lock });
        for (const page of report.pages) {
          if (page.state === "missing" || page.state === "human") continue;
          if (
            !pagesWanted.some(
              (w) => w === page.id || w === page.file || w === page.key || w === page.target,
            )
          )
            continue;
          const translation = await translated(page.target);
          lock.pages[page.key] = stampPage(lock.pages[page.key], page.english, {
            fields: Object.keys(page.english.fields),
            body: translation.body.trim() !== "",
          });
          pages++;
        }
      }
      if (prefixes.length) {
        for (const s of stringStatus(locale, lock).strings) {
          if (
            s.state === "missing" ||
            !prefixes.some(
              (p) => s.key === p || s.key.startsWith(`${p}.`) || s.key.startsWith(`${p}:`),
            )
          )
            continue;
          lock.strings[s.key] = s.hash;
          strings++;
        }
      }
      await writeLock(cwd, locale, lock);
      log(`${locale}: stamped ${pages} pages and ${strings} strings`);
    }
    return 0;
  }

  log("usage: pnpm i18n [status|adopt|stamp] [--locale <a,b>] ...");
  return 1;
}

const isMain = process.argv[1]?.endsWith("scripts/i18n/index.ts");
if (isMain) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (error: Error) => {
      console.error(error.message);
      process.exit(1);
    },
  );
}
