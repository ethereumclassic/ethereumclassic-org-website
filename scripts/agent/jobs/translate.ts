import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { getLocale, locales } from "../../../src/i18n/locales";
import { splitFrontmatter } from "../../../src/loaders/frontmatter";
import { mergeLocale } from "../../../src/loaders/locale-merge";
import { findWikilinks } from "../../../src/loaders/wikilink-syntax";
import { postObject } from "../../../src/schemas/blog";
import { isEntityType } from "../../../src/schemas/entity-types";
import { plainImage, translatableOf } from "../../../src/schemas/fields";
import { registryEntry } from "../../../src/schemas/index";
import { lockPath, readLock, stampPage, writeLock } from "../../i18n/lock";
import { pageStatus, readEnglish, schemaParts } from "../../i18n/status";
import { bodyParts, normalizeBody, type PageUnits } from "../../i18n/units";
import { parseJsonReply } from "../../lib/llm";
import { toYaml } from "../../lib/yaml-out";
import { type Issue, type Job, limitOption, listOption, type Options, option } from "../job";
import { projectPath, readText, writeReport } from "../work";

export interface TranslateItem {
  id: string;
  type: string;
  english: string;
  target: string;
  reason: "missing" | "outdated" | "partial";
  fields: Record<string, unknown>;
  body?: boolean;
  keepBody?: boolean;
  parts?: number[];
  key: string;
  source: PageUnits;
}

function localeOf(options: Options): string {
  const code = option(options, "locale");
  if (!code) throw new Error("translate needs --locale <code>, such as --locale ja");
  if (code === "en" || !locales.some((l) => l.code === code)) {
    throw new Error(
      `"${code}" is not a locale to translate into. Locales: ${locales
        .filter((l) => l.code !== "en")
        .map((l) => l.code)
        .join(", ")}`,
    );
  }
  return code;
}

function localeSchema(type: string) {
  if (isEntityType(type)) {
    const entry = registryEntry(type);
    return translatableOf(entry.object(plainImage), entry.localeFields);
  }
  return translatableOf(postObject(plainImage));
}

export function bodyIssues(english: string, translated: string): string[] {
  const out: string[] = [];
  if (english.trim() && !translated.trim()) {
    out.push("has no body, translate the English body");
    return out;
  }
  if (!english.trim()) return out;
  const compare = (what: string, a: string[], b: string[], ordered = true) => {
    const x = ordered ? a : [...a].sort();
    const y = ordered ? b : [...b].sort();
    if (JSON.stringify(x) !== JSON.stringify(y)) {
      const lost = a.filter((v) => !b.includes(v));
      const added = b.filter((v) => !a.includes(v));
      out.push(
        `changes the ${what}${lost.length ? `, missing ${lost.slice(0, 3).join(" ")}` : ""}${added.length ? `, added ${added.slice(0, 3).join(" ")}` : ""}${!lost.length && !added.length ? ", same ones in another order" : ""}`,
      );
    }
  };
  compare(
    "[[links]]",
    findWikilinks(english).map((l) => `[[${l.id}${l.heading ? `#${l.heading}` : ""}]]`),
    findWikilinks(translated).map((l) => `[[${l.id}${l.heading ? `#${l.heading}` : ""}]]`),
  );
  compare("directives", directiveLines(english), directiveLines(translated));
  compare("code blocks", fencedBlocks(english), fencedBlocks(translated));
  compare("inline code", inlineCode(english), inlineCode(translated), false);
  compare("link targets", linkTargets(english), linkTargets(translated), false);
  compare("headings", headingLevels(english), headingLevels(translated));
  return out;
}

const stripFences = (text: string) =>
  text.replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[^\n]*$/gm, "");

const directiveLines = (text: string) =>
  stripFences(text)
    .split("\n")
    .filter((line) => /^\s*:{2,3}[A-Za-z]/.test(line))
    .map((line) => line.trim());

const fencedBlocks = (text: string) =>
  [...text.matchAll(/^ {0,3}(`{3,}|~{3,})[^\n]*\n([\s\S]*?)^ {0,3}\1[^\n]*$/gm)].map(
    (m) => m[2] ?? "",
  );

const inlineCode = (text: string) =>
  [...stripFences(text).matchAll(/(`+)([^`\n]+?)\1/g)].map((m) => m[2] ?? "");

const linkTargets = (text: string) =>
  [...stripFences(text).matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)].map(
    (m) => m[1] ?? "",
  );

const headingLevels = (text: string) =>
  stripFences(text)
    .split("\n")
    .filter((line) => /^#{1,6}\s/.test(line))
    .map((line) => line.match(/^#+/)?.[0] ?? "");

export function localeFile(type: string, fields: Record<string, unknown>, body: string): string {
  const { keys } = schemaParts(type);
  const ordered: Record<string, unknown> = {};
  for (const key of keys) {
    const value = fields[key];
    if (
      value !== undefined &&
      value !== null &&
      value !== "" &&
      !(Array.isArray(value) && !value.length)
    ) {
      ordered[key] = value;
    }
  }
  ordered.translation = "machine";
  const text = body.replace(/^\n+/, "").replace(/\s+$/, "");
  return `---\n${toYaml(ordered)}---\n${text ? `\n${text}\n` : ""}`;
}

export const translate: Job<TranslateItem> = {
  name: "translate",
  description: "translate wiki pages and posts into one locale, --locale <code>",
  workName: (options) => `translate-${localeOf(options)}`,

  async prepare(ctx) {
    const locale = localeOf(ctx.options);
    const scope = option(ctx.options, "scope")?.replace(/^\/+|\/+$/g, "");
    const ids = listOption(ctx.options, "ids");
    const only = listOption(ctx.options, "fields");
    const limit = limitOption(ctx.options, 25);
    const rootRel = projectPath(ctx.root, ctx.cwd);
    const lock = await readLock(ctx.cwd, locale);
    const report = await pageStatus({
      cwd: ctx.cwd,
      root: ctx.root,
      english: await readEnglish(ctx),
      locale,
      lock,
    });
    const items: TranslateItem[] = [];
    const human: string[] = [];
    const unlocked: string[] = [];
    const wanted = (unit: string) => !only.length || only.includes(unit);
    for (const page of report.pages) {
      if (ids.length && !ids.includes(page.id)) continue;
      if (scope && !page.file.startsWith(`${rootRel}/${scope}/`)) continue;
      if (page.state === "human") {
        if (page.humanStale) human.push(page.target);
        continue;
      }
      if (page.state === "unlocked") {
        unlocked.push(page.target);
        continue;
      }
      if (page.state === "fresh") continue;
      const englishText = (await readText(resolve(ctx.cwd, page.file))) ?? "";
      const { data } = splitFrontmatter(englishText, page.file);
      const todo = (unit: string) =>
        page.state === "missing" || page.units[unit] === "stale" || page.units[unit] === "missing";
      const fields: Record<string, unknown> = {};
      for (const key of Object.keys(page.english.fields))
        if (todo(key) && wanted(key)) fields[key] = data[key];
      const existing =
        page.state === "missing" ? null : await readText(resolve(ctx.cwd, page.target));
      const hasBody =
        existing !== null && splitFrontmatter(existing, page.target).body.trim() !== "";
      const bodyTodo = page.english.body !== undefined && todo("body") && wanted("body");
      if (!Object.keys(fields).length && !bodyTodo) continue;
      items.push({
        id: page.id,
        type: page.type,
        english: page.file,
        target: page.target,
        reason:
          page.state === "missing" ? "missing" : page.state === "stale" ? "outdated" : "partial",
        fields,
        ...(bodyTodo ? {} : hasBody ? { keepBody: true } : only.length ? { body: false } : {}),
        ...(bodyTodo && page.units.body === "stale" && page.parts ? { parts: page.parts } : {}),
        key: page.key,
        source: page.english,
      });
    }
    const missing = ids.filter((id) => !report.pages.some((p) => p.id === id));
    if (missing.length) throw new Error(`no page ${missing.join(", ")}`);
    const picked = items.slice(0, limit);
    const name = getLocale(locale).name;
    const lines = [
      `# translate ${locale} work list`,
      "",
      `Follow agents/translate.md. Target language: ${name} (${locale}). ${picked.length} of ${items.length} pages that need it.`,
      "",
    ];
    const why = {
      missing: "no translation yet",
      outdated: "the English changed since the translation",
      partial: "parts of the page were never translated",
    };
    for (const item of picked) {
      const english = item.parts
        ? bodyParts(
            splitFrontmatter((await readText(resolve(ctx.cwd, item.english))) ?? "", item.english)
              .body,
          )
        : [];
      lines.push(
        `## ${item.id}`,
        "",
        `- English: ${item.english}`,
        `- write: ${item.target}`,
        `- why: ${why[item.reason]}`,
        `- fields to translate: ${Object.keys(item.fields).join(", ") || "none"}`,
        ...(item.reason !== "missing" && Object.keys(item.fields).length
          ? ["- keep every other field of the translation as it is"]
          : []),
        ...(item.body === false ? ["- body: leave it out, this pass is fields only"] : []),
        ...(item.keepBody ? ["- body: current, leave it exactly as it is"] : []),
        ...(item.parts
          ? [
              `- body: only these sections changed, retranslate them and keep the rest: ${item.parts
                .map((i) =>
                  i === 0
                    ? "the text before the first ## heading"
                    : `"${(english[i] ?? "").split("\n")[0]?.replace(/^##\s+/, "")}"`,
                )
                .join(", ")}`,
            ]
          : []),
        "",
      );
    }
    if (human.length) {
      lines.push(
        "## Left for a Person",
        "",
        "A person translated these and their English changed since. The job does not touch them.",
        "",
      );
      for (const file of human) lines.push(`- ${file}`);
      lines.push("");
    }
    if (unlocked.length) {
      lines.push(
        "## Not in the Lock",
        "",
        `${unlocked.length} translations have no source in i18n/${locale}.lock.json, so the job cannot tell what changed. Run pnpm i18n adopt --locale ${locale} first.`,
        "",
      );
    }
    return {
      items: picked,
      allowed: [...picked.map((i) => i.target), projectPath(lockPath(ctx.cwd, locale), ctx.cwd)],
      readable: `${lines.join("\n")}\n`,
    };
  },

  async check(ctx, manifest, changed) {
    const issues: Issue[] = [];
    for (const item of manifest.items) {
      if (!changed.includes(item.target)) continue;
      const add = (message: string) => issues.push({ file: item.target, message });
      const text = await readText(resolve(ctx.cwd, item.target));
      if (text === null) {
        add("was deleted");
        continue;
      }
      let parsed: ReturnType<typeof splitFrontmatter>;
      try {
        parsed = splitFrontmatter(text, item.target);
      } catch (error) {
        add((error as Error).message);
        continue;
      }
      const result = localeSchema(item.type).safeParse(parsed.data);
      if (!result.success) {
        for (const issue of result.error.issues)
          add(`${issue.path.join(".") || "frontmatter"}: ${issue.message}`);
      }
      if (parsed.data.translation !== "machine") add('set "translation: machine"');
      const englishText = (await readText(resolve(ctx.cwd, item.english))) ?? "";
      const english = splitFrontmatter(englishText, item.english);
      const { keys, localeFields } = schemaParts(item.type);
      try {
        mergeLocale(english.data, parsed.data, keys, item.target, localeFields);
      } catch (error) {
        add((error as Error).message.replace(`${item.target}: `, ""));
      }
      for (const key of keys) {
        const value = parsed.data[key];
        if (english.data[key] === undefined && value !== undefined)
          add(`sets "${key}", which the English page leaves out`);
        else if (item.body === false && value !== undefined && !(key in item.fields))
          add(`sets "${key}", which this fields-only pass leaves out`);
      }
      if (item.body === false) {
        if (parsed.body.trim()) add("has a body, this pass is fields only");
      } else if (item.keepBody) {
        const before = splitFrontmatter(manifest.allowed[item.target] ?? "", item.target).body;
        if (normalizeBody(before) !== normalizeBody(parsed.body))
          add("changes the body, which is current, leave it as it was");
      } else {
        for (const problem of bodyIssues(english.body, parsed.body)) add(`body ${problem}`);
      }
    }
    return issues;
  },

  group: (_manifest, file) => [file],

  async stamp(ctx, manifest, kept) {
    const locale = localeOf(manifest.options);
    const lock = await readLock(ctx.cwd, locale);
    let stamped = 0;
    for (const item of manifest.items) {
      if (!kept.includes(item.target)) continue;
      lock.pages[item.key] = stampPage(lock.pages[item.key], item.source, {
        fields: Object.keys(item.fields),
        body: item.body !== false && !item.keepBody,
      });
      stamped++;
    }
    if (stamped) await writeLock(ctx.cwd, locale, lock);
    return `translate ${locale}: ${stamped} page${stamped === 1 ? "" : "s"} stamped in i18n/${locale}.lock.json`;
  },

  async api(ctx, manifest, llm) {
    const locale = localeOf(manifest.options);
    const name = getLocale(locale).name;
    const brief = (await readText(resolve(ctx.cwd, "agents/translate.md"))) ?? "";
    const system = [
      `You run the translate job for ethereumclassic.org, into ${name} (${locale}). The brief follows.`,
      "Answer with JSON only.",
      "",
      brief,
    ].join("\n");
    let written = 0;
    let failed = 0;
    for (const item of manifest.items) {
      const englishText = (await readText(resolve(ctx.cwd, item.english))) ?? "";
      const { body } = splitFrontmatter(englishText, item.english);
      const before = manifest.allowed[item.target];
      const old = before ? splitFrontmatter(before, item.target) : { data: {}, body: "" };
      const sendBody = item.body !== false && !item.keepBody;
      const payload = {
        fields: item.fields,
        ...(sendBody ? { body } : {}),
        ...(sendBody && item.parts && old.body.trim()
          ? { translation: old.body, changedSections: item.parts }
          : {}),
      };
      const prompt = [
        `Translate this page into ${name}. Reply with {"fields": {...}${sendBody ? ', "body": "..."' : ""}}, the same field names${sendBody ? ", the body as Markdown" : ""}.`,
        "Leave out a field to keep its English value, such as a proper noun used as a title.",
        ...(payload.translation
          ? [
              "The current translation of the body is under translation. Only the sections listed in changedSections changed in the English, counting the text before the first ## heading as 0. Reply with the whole body, those sections translated again from the English and every other section kept exactly as it is.",
            ]
          : []),
        "",
        JSON.stringify(payload, null, 2),
      ].join("\n");
      try {
        const reply = parseJsonReply(await llm.complete({ system, prompt, maxTokens: 32000 })) as {
          fields?: Record<string, unknown>;
          body?: unknown;
        };
        const fields: Record<string, unknown> = { ...old.data };
        delete fields.translation;
        for (const key of Object.keys(item.fields)) delete fields[key];
        if (reply.fields && typeof reply.fields === "object")
          for (const [key, value] of Object.entries(reply.fields))
            if (key in item.fields) fields[key] = value;
        const text = localeFile(
          item.type,
          fields,
          !sendBody
            ? item.keepBody
              ? old.body
              : ""
            : typeof reply.body === "string"
              ? reply.body
              : "",
        );
        await writeFile(resolve(ctx.cwd, item.target), text);
        written++;
      } catch (error) {
        ctx.log(`translate: ${item.id} failed, ${(error as Error).message}`);
        failed++;
      }
    }
    return `translate ${locale}: ${written} pages written, ${failed} failed, ${llm.calls()} model calls`;
  },

  async offline(ctx, manifest) {
    const locale = localeOf(manifest.options);
    const lines = [
      `# Pages That Need a ${getLocale(locale).name} Translation`,
      "",
      `No model is configured, so nothing was translated. Run \`pnpm agent translate --locale ${locale}\` with a harness, or set a key and add --api.`,
      "",
      ...manifest.items.map(
        (i) => `- ${i.english} (${i.reason === "missing" ? "no translation" : i.reason})`,
      ),
    ];
    const file = await writeReport(ctx.cwd, `translate-${locale}.md`, `${lines.join("\n")}\n`);
    return `translate ${locale}: skipped without a model, ${manifest.items.length} pages listed in ${file}`;
  },
};
