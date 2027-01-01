import { readdir } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import type { ContentIndex } from "../../src/graph/index-scan";
import {
  type Block,
  blockFile,
  blocks,
  emptyIsMissing,
  englishBlock,
  localeBlock,
  openMaps,
} from "../../src/i18n/catalog";
import { splitFrontmatter } from "../../src/loaders/frontmatter";
import { postObject } from "../../src/schemas/blog";
import { isEntityType } from "../../src/schemas/entity-types";
import { type LocaleField, plainImage, translatableKeys } from "../../src/schemas/fields";
import { registryEntry } from "../../src/schemas/index";
import { projectPath, readText } from "../agent/work";
import type { Lock } from "./lock";
import { hashValue, leaves, normalizeBody, type PageUnits, pageUnits, textOf } from "./units";

export function schemaParts(type: string): {
  keys: string[];
  localeFields: Readonly<Record<string, LocaleField>>;
} {
  if (isEntityType(type)) {
    const entry = registryEntry(type);
    return { keys: [...entry.translatable], localeFields: entry.localeFields };
  }
  return { keys: translatableKeys(postObject(plainImage)), localeFields: {} };
}

export interface Source {
  id: string;
  type: string;
  file: string;
}

export function translationSources(index: ContentIndex): Source[] {
  return [
    ...[...index.entries.values()].map((e) => ({ id: e.id, type: e.type, file: e.file })),
    ...[...index.records.values()]
      .filter((r) => r.collection === "blog")
      .map((r) => ({ id: r.id, type: "post", file: r.file })),
  ].sort((a, b) => a.file.localeCompare(b.file));
}

export const targetOf = (english: string, locale: string) =>
  `${dirname(english)}/index.${locale}.md`;

export type UnitState = "fresh" | "stale" | "unlocked" | "missing";

export interface PageStatus extends Source {
  key: string;
  target: string;
  state: "fresh" | "stale" | "unlocked" | "partial" | "missing" | "human";
  units: Record<string, UnitState>;
  parts?: number[];
  english: PageUnits;
  humanStale?: boolean;
}

export interface PageReport {
  pages: PageStatus[];
  orphanFiles: string[];
  orphanLocks: string[];
}

async function walk(dir: string, out: string[] = []): Promise<string[]> {
  for (const entry of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path, out);
    else if (entry.isFile()) out.push(path);
  }
  return out;
}

export interface English {
  pages: { source: Source; units: PageUnits; words: number }[];
  files: Set<string>;
}

export async function readEnglish(opts: {
  cwd: string;
  root: string;
  index: ContentIndex;
}): Promise<English> {
  const { cwd, root, index } = opts;
  const [files, pages] = await Promise.all([
    walk(root),
    Promise.all(
      translationSources(index).map(async (source) => {
        const text = (await readText(resolve(cwd, source.file))) ?? "";
        const { data, body } = splitFrontmatter(text, source.file);
        return {
          source,
          units: pageUnits(data, body, schemaParts(source.type).keys),
          words: body.split(/\s+/).filter(Boolean).length,
        };
      }),
    ),
  ]);
  return { pages, files: new Set(files.map((f) => projectPath(f, cwd))) };
}

export async function pageStatus(opts: {
  cwd: string;
  root: string;
  english: English;
  locale: string;
  lock: Lock;
}): Promise<PageReport> {
  const { cwd, root, locale, lock } = opts;
  const { files } = opts.english;
  const pages: PageStatus[] = [];
  const texts = await Promise.all(
    opts.english.pages.map(({ source }) => {
      const target = targetOf(source.file, locale);
      return files.has(target) ? readText(resolve(cwd, target)) : null;
    }),
  );
  for (const [i, { source, units: english }] of opts.english.pages.entries()) {
    const key = relative(root, resolve(cwd, source.file)).split("\\").join("/");
    const target = targetOf(source.file, locale);
    const units: Record<string, UnitState> = {};
    const base = { ...source, key, target, english, units };
    const text = texts[i] ?? null;
    if (text === null) {
      for (const field of Object.keys(english.fields)) units[field] = "missing";
      if (english.body) units.body = "missing";
      pages.push({ ...base, state: "missing" });
      continue;
    }
    const translated = splitFrontmatter(text, target);
    const locked = lock.pages[key];
    for (const [field, value] of Object.entries(english.fields)) {
      const was = locked?.fields[field];
      if (was) units[field] = was === value ? "fresh" : "stale";
      else units[field] = translated.data[field] !== undefined ? "unlocked" : "missing";
    }
    let parts: number[] | undefined;
    if (english.body) {
      if (locked?.body) {
        units.body = locked.body === english.body ? "fresh" : "stale";
        if (units.body === "stale" && locked.parts?.length === english.parts?.length)
          parts = (english.parts ?? []).flatMap((h, i) => (locked.parts?.[i] === h ? [] : [i]));
      } else units.body = normalizeBody(translated.body) ? "unlocked" : "missing";
    }
    const states = Object.values(units);
    const has = (s: UnitState) => states.includes(s);
    if (translated.data.translation === "human") {
      pages.push({ ...base, state: "human", humanStale: has("stale") });
      continue;
    }
    const state = has("stale")
      ? "stale"
      : has("unlocked")
        ? "unlocked"
        : has("missing")
          ? "partial"
          : "fresh";
    pages.push({ ...base, state, ...(parts ? { parts } : {}) });
  }
  const known = new Set(pages.map((p) => p.target));
  const orphanFiles = [...files].filter((f) => f.endsWith(`/index.${locale}.md`) && !known.has(f));
  const keys = new Set(pages.map((p) => p.key));
  const orphanLocks = Object.keys(lock.pages).filter((k) => !keys.has(k));
  return { pages, orphanFiles, orphanLocks };
}

export interface StringStatus {
  block: Block;
  path: string;
  key: string;
  file: string;
  state: UnitState;
  english: unknown;
  current?: unknown;
  hash: string;
}

export interface StringReport {
  strings: StringStatus[];
  orphans: { key: string; file: string }[];
  orphanLocks: string[];
}

export function stringStatus(locale: string, lock: Lock): StringReport {
  const strings: StringStatus[] = [];
  const orphans: StringReport["orphans"] = [];
  for (const block of blocks) {
    const english = leaves(englishBlock(block));
    const own = leaves(localeBlock(block, locale));
    const file = blockFile(block, locale);
    for (const path of own.keys())
      if (!english.has(path)) {
        const open = Object.entries(openMaps).find(([map]) =>
          `${block}:${path}`.startsWith(`${map}.`),
        );
        if (open) english.set(path, open[1](path.split(".").at(-1) ?? path));
        else orphans.push({ key: `${block}:${path}`, file });
      }
    for (const [path, value] of english) {
      const key = `${block}:${path}`;
      const hash = hashValue(value);
      const current = own.get(path);
      const present = current !== undefined && !(emptyIsMissing(block) && current === "");
      const was = lock.strings[key];
      const state: UnitState = was
        ? was === hash
          ? "fresh"
          : "stale"
        : present
          ? "unlocked"
          : "missing";
      strings.push({
        block,
        path,
        key,
        file,
        state,
        english: value,
        hash,
        ...(present ? { current } : {}),
      });
    }
  }
  const keys = new Set(strings.map((s) => s.key));
  return { strings, orphans, orphanLocks: Object.keys(lock.strings).filter((k) => !keys.has(k)) };
}

export function shown(value: unknown, max = 160): string {
  const text = textOf(value).replace(/\s+/g, " ");
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}
