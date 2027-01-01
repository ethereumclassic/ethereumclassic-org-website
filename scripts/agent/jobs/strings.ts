import { join } from "node:path";
import {
  type Block,
  blocks,
  emptyIsMissing,
  englishBlock,
  englishFiles,
  localeBlock,
} from "../../../src/i18n/catalog";
import { getLocale, locales } from "../../../src/i18n/locales";
import { lockPath, readLock, writeLock } from "../../i18n/lock";
import { shown, stringStatus } from "../../i18n/status";
import { hash, leaves, textOf } from "../../i18n/units";
import { type Issue, type Job, limitOption, type Options, option } from "../job";
import { projectPath, readText, workDirFor, writeReport } from "../work";

export interface StringItem {
  block: Block;
  path: string;
  key: string;
  file: string;
  reason: "missing" | "stale";
  english: string;
  kind: "string" | "function" | "list";
  current?: string;
  hash: string;
}

function localeOf(options: Options): string {
  const code = option(options, "locale");
  if (!code) throw new Error("strings needs --locale <code>, such as --locale de");
  if (code === "en" || !locales.some((l) => l.code === code))
    throw new Error(`"${code}" is not a locale to translate into`);
  return code;
}

const kindOf = (value: unknown): StringItem["kind"] =>
  typeof value === "function" ? "function" : typeof value === "string" ? "string" : "list";

const englishDigest = () =>
  hash(
    blocks
      .map((b) => [...leaves(englishBlock(b))].map(([k, v]) => `${k}=${textOf(v)}`).join("\n"))
      .join("\n"),
  );

const placeholders = (text: string) =>
  [...text.matchAll(/\{(\w+)\}/g)]
    .map((m) => m[1])
    .sort()
    .join(",");
const claims = (text: string) => (text.match(/\[\[|\]\]/g) ?? []).length;

export function stringIssues(english: unknown, value: unknown): string[] {
  const out: string[] = [];
  if (kindOf(english) !== kindOf(value)) {
    out.push(`is a ${kindOf(value)}, the English is a ${kindOf(english)}`);
    return out;
  }
  if (typeof english === "string" && typeof value === "string") {
    if (placeholders(english) !== placeholders(value))
      out.push(`changes the {placeholders}, the English has {${placeholders(english) || "none"}}`);
    if (claims(english) !== claims(value)) out.push("changes the [[ ]] brackets");
  }
  if (Array.isArray(english) && Array.isArray(value) && english.length !== value.length)
    out.push(`has ${value.length} items, the English has ${english.length}`);
  return out;
}

export const strings: Job<StringItem> = {
  name: "strings",
  description: "translate the interface strings of one locale, --locale <code>",
  workName: (options) => `strings-${localeOf(options)}`,

  async prepare(ctx) {
    const locale = localeOf(ctx.options);
    const limit = limitOption(ctx.options, 1000);
    const lock = await readLock(ctx.cwd, locale);
    const report = stringStatus(locale, lock);
    const items: StringItem[] = report.strings
      .filter((s) => s.state === "missing" || s.state === "stale")
      .map((s) => ({
        block: s.block,
        path: s.path,
        key: s.key,
        file: s.file,
        reason: s.state as StringItem["reason"],
        english: textOf(s.english),
        kind: kindOf(s.english),
        ...(s.current !== undefined ? { current: textOf(s.current) } : {}),
        hash: s.hash,
      }));
    const picked = items.slice(0, limit);
    const unlocked = report.strings.filter((s) => s.state === "unlocked").length;
    const lines = [
      `# strings ${locale} work list`,
      "",
      `Follow agents/strings.md. Target language: ${getLocale(locale).name} (${locale}). ${picked.length} of ${items.length} strings that need it.`,
      "",
    ];
    for (const file of [...new Set(picked.map((i) => i.file))]) {
      lines.push(`## ${file}`, "");
      for (const item of picked.filter((i) => i.file === file)) {
        lines.push(
          `- \`${item.block}\` \`${item.path}\` (${item.reason === "missing" ? "not translated" : "English changed"}${item.kind === "string" ? "" : `, a ${item.kind}`})`,
          `  - English: ${shown(item.english, 400)}`,
          ...(item.current !== undefined ? [`  - now: ${shown(item.current, 400)}`] : []),
        );
      }
      lines.push("");
    }
    if (report.orphans.length) {
      lines.push("## Keys the English No Longer Has", "", "Remove these.", "");
      for (const o of report.orphans) lines.push(`- ${o.file}: \`${o.key}\``);
      lines.push("");
    }
    if (unlocked)
      lines.push(
        `${unlocked} translated strings have no source in i18n/${locale}.lock.json. Run pnpm i18n adopt --locale ${locale} first to see which of them changed.`,
        "",
      );
    const files = [
      ...new Set([...picked.map((i) => i.file), ...report.orphans.map((o) => o.file)]),
    ];
    return {
      items: picked,
      allowed: [...files, projectPath(lockPath(ctx.cwd, locale), ctx.cwd)],
      readable: `${lines.join("\n")}\n`,
      extras: { "english.txt": `${englishDigest()}\n` },
    };
  },

  async check(ctx, manifest) {
    const locale = localeOf(manifest.options);
    const issues: Issue[] = [];
    const digest = (
      await readText(join(workDirFor(manifest.name, ctx.cwd), "english.txt"))
    )?.trim();
    if (digest && digest !== englishDigest())
      issues.push({
        file: englishFiles[0],
        message: "the English strings changed during the run, put them back",
      });
    for (const block of blocks) {
      const english = leaves(englishBlock(block));
      const own = leaves(localeBlock(block, locale));
      for (const item of manifest.items.filter((i) => i.block === block)) {
        const value = own.get(item.path);
        if (value === undefined || (emptyIsMissing(block) && value === "")) continue;
        for (const problem of stringIssues(english.get(item.path), value))
          issues.push({ file: item.file, message: `${item.key} ${problem}` });
      }
    }
    for (const o of stringStatus(locale, { pages: {}, strings: {} }).orphans)
      issues.push({ file: o.file, message: `${o.key} is not in the English, remove it` });
    return issues;
  },

  group: (_manifest, file) => [file],

  async stamp(ctx, manifest, _kept, issues) {
    const locale = localeOf(manifest.options);
    const failed = new Set(issues.map((i) => i.file));
    const lock = await readLock(ctx.cwd, locale);
    let stamped = 0;
    for (const block of blocks) {
      const own = leaves(localeBlock(block, locale));
      for (const item of manifest.items.filter((i) => i.block === block)) {
        const value = own.get(item.path);
        if (failed.has(item.file) || value === undefined || (emptyIsMissing(block) && value === ""))
          continue;
        lock.strings[item.key] = item.hash;
        stamped++;
      }
    }
    if (stamped) await writeLock(ctx.cwd, locale, lock);
    return `strings ${locale}: ${stamped} string${stamped === 1 ? "" : "s"} stamped in i18n/${locale}.lock.json`;
  },

  async api(_ctx, manifest) {
    return `strings ${localeOf(manifest.options)}: the string files are TypeScript, run this job with a harness, nothing written`;
  },

  async offline(ctx, manifest) {
    const locale = localeOf(manifest.options);
    const lines = [
      `# Strings That Need a ${getLocale(locale).name} Translation`,
      "",
      ...manifest.items.map((i) => `- ${i.file} \`${i.key}\` (${i.reason})`),
    ];
    const file = await writeReport(ctx.cwd, `strings-${locale}.md`, `${lines.join("\n")}\n`);
    return `strings ${locale}: ${manifest.items.length} strings listed in ${file}`;
  },
};
