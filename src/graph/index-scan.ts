// Memoised on globalThis because the Astro config and the content config load separate module
// graphs and would otherwise scan twice.

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { contentRoot, projectPath } from "../content-root";
import { defaultLocale } from "../i18n/locales";
import {
  listDataFiles,
  listRecordFolders,
  type RecordFolder,
  readRecordFolder,
} from "../loaders/folder";
import { parseYaml } from "../loaders/frontmatter";
import { translatesPage } from "../loaders/locale-merge";
import { findWikilinks } from "../loaders/wikilink-syntax";
import {
  blogSlugPattern,
  type EntityType,
  entityFolders,
  entityTypes,
  idPattern,
  isOpinion,
  isReservedId,
  type NodeKind,
  type RecordKind,
  sectionIndexes,
  titleFromId,
} from "../schemas/entity-types";
import { seriesObject } from "../schemas/records";
import { stableHash } from "./hash";
import { type QuestionEntry, type QuestionRef, questionEntries } from "./questions";
import { fieldRelationsFor, nestedRelationsFor } from "./relations";

export interface IndexEntry {
  id: string;
  type: EntityType;
  folder: string;
  file: string;
  titles: Record<string, string>;
  summaries: Record<string, string>;
  aliases: Record<string, string[]>;
  /**
   * Locales the page has its own text in, English first. A locale file with no translated body
   * leaves its locale out.
   */
  locales: string[];
  localeFiles: string[];
  status: string;
  managed?: string;
  categories: string[];
  chain?: string;
  block?: number;
  date?: string;
  planned?: number;
  target?: string;
  kind?: string;
  series?: string;
  recording?: string;
  order?: number;
  added?: string;
  tags: string[];
  kinds: string[];
  lifecycle?: string;
  lifecycleSince?: string;
  reported?: boolean;
  relations: Record<string, string[]>;
  inline: string[];
  refs: string[];
  hub?: { sections: unknown[]; featured: string[] };
  questions?: QuestionEntry[];
  hash: string;
  linkHash: string;
}

export interface RecordEntry {
  key: string;
  id: string;
  kind: RecordKind;
  collection: "blog" | "videos" | "news" | "resources";
  file: string;
  titles: Record<string, string>;
  summaries: Record<string, string>;
  locales: string[];
  localeFiles: string[];
  date?: string;
  status: string;
  subkind?: string;
  url?: string;
  tags: string[];
  source?: string;
  language?: string;
  media?: string;
  embeds: string[];
  series?: string;
  part?: number;
  relations: Record<string, string[]>;
  inline: string[];
  hash: string;
}

export interface SeriesEntry {
  id: string;
  file: string;
  titles: Record<string, string>;
  page?: string;
  prefix?: boolean;
}

export interface ContentIndex {
  root: string;
  entries: ReadonlyMap<string, IndexEntry>;
  byType: ReadonlyMap<EntityType, readonly IndexEntry[]>;
  records: ReadonlyMap<string, RecordEntry>;
  series: ReadonlyMap<string, SeriesEntry>;
  names: ReadonlyMap<string, readonly string[]>;
  /**
   * Every FAQ question by its id. A question id is an address like an entity id and /<id>/
   * redirects to its heading, so no entity or other question may share it.
   */
  questions: ReadonlyMap<string, QuestionRef>;
  hash: string;
  typeHashes: ReadonlyMap<EntityType, string>;
}

export interface ScanIssue {
  file: string;
  field?: string;
  message: string;
}

export interface EntitySource {
  entry: IndexEntry;
  folder: RecordFolder;
}

export interface RecordSource {
  entry: RecordEntry;
  data: Record<string, unknown>;
  bodies: { file: string; body: string; offset: number }[];
  credits?: { file: string; data: unknown };
}

export interface ContentScan {
  index: ContentIndex;
  issues: ScanIssue[];
  entities: EntitySource[];
  records: RecordSource[];
  feedSources: { file: string; data: Record<string, unknown> }[];
}

const str = (v: unknown): string | undefined => (typeof v === "string" && v.trim() ? v : undefined);
const num = (v: unknown): number | undefined => (typeof v === "number" ? v : undefined);
const strList = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

function recordingOf(fm: Record<string, unknown>): string | undefined {
  const video = (fm.video ?? {}) as Record<string, unknown>;
  return str(video.provider) && str(video.id) ? `${video.provider}:${video.id}` : undefined;
}

function lifecycleOf(fm: Record<string, unknown>): {
  lifecycle?: string;
  lifecycleSince?: string;
  reported?: boolean;
} {
  const lifecycle = (fm.lifecycle ?? {}) as Record<string, unknown>;
  const status = str(lifecycle.status);
  const since = str(lifecycle.since);
  const reports = Array.isArray(fm.reports) ? (fm.reports as Record<string, unknown>[]) : [];
  const reported = reports.some(
    (r) => r && typeof r === "object" && r.outcome !== "delisted" && r.outcome !== "cleared",
  );
  return {
    ...(status && status !== "active" ? { lifecycle: status } : {}),
    ...(status && status !== "active" && since ? { lifecycleSince: since } : {}),
    ...(reported ? { reported } : {}),
  };
}

function unique(ids: Iterable<string>): string[] {
  return [...new Set(ids)];
}

const tags = (v: unknown): string[] =>
  unique(strList(v).map((tag) => tag.trim().toLowerCase().replace(/\s+/g, "-")));

const kindBlocks = ["wallet", "exchange", "dapp", "channel"] as const;

function blockKinds(fm: Record<string, unknown>): string[] {
  const out: string[] = [];
  for (const category of kindBlocks) {
    const block = fm[category];
    if (block && typeof block === "object" && !Array.isArray(block)) {
      for (const kind of strList((block as Record<string, unknown>).kinds)) {
        out.push(`${category}.${kind}`);
      }
    }
  }
  return out;
}

const endpointBlocks = ["rpc", "explorer"] as const;

function dataRefs(type: EntityType, fm: Record<string, unknown>): string[] {
  const out: string[] = [];
  for (const category of endpointBlocks) {
    const block = fm[category];
    if (!block || typeof block !== "object" || Array.isArray(block)) continue;
    const endpoints = (block as Record<string, unknown>).endpoints;
    if (!Array.isArray(endpoints)) continue;
    for (const endpoint of endpoints) {
      if (endpoint && typeof endpoint === "object") {
        out.push(str((endpoint as Record<string, unknown>).network) ?? "mainnet");
      }
    }
  }
  if (type === "disambiguation") out.push(...strList(fm.targets));
  return unique(out);
}

export function videoEmbeds(bodies: readonly string[]): string[] {
  const out: string[] = [];
  for (const body of bodies) {
    let fence: string | undefined;
    for (const line of body.split("\n")) {
      const marker = line.match(/^\s{0,3}(`{3,}|~{3,})/)?.[1];
      if (marker) {
        if (!fence) fence = marker;
        else if (marker[0] === fence[0] && marker.length >= fence.length) fence = undefined;
        continue;
      }
      if (fence) continue;
      const attrs = line.match(/^\s*::video\{([^}]*)\}/)?.[1];
      if (!attrs) continue;
      const value = (name: string) =>
        attrs
          .match(new RegExp(`(?:^|\\s)${name}=(?:"([^"]*)"|'([^']*)'|([^\\s]+))`))
          ?.slice(1)
          .find((v) => v !== undefined);
      const provider = value("provider");
      const id = value("id");
      if (provider && id) out.push(`${provider}:${id}`);
    }
  }
  return unique(out);
}

function storedRelations(kind: NodeKind, fm: Record<string, unknown>): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  const block = fm.relations;
  if (block && typeof block === "object" && !Array.isArray(block)) {
    for (const relation of nestedRelationsFor(kind)) {
      const ids = strList((block as Record<string, unknown>)[relation.name]);
      if (ids.length) out[relation.name] = ids;
    }
  }
  for (const relation of fieldRelationsFor(kind)) {
    const ids = strList(fm[relation.field]);
    if (ids.length) out[relation.name] = ids;
  }
  return out;
}

export function seeAlsoRefs(body: string): string[] {
  const out: string[] = [];
  let fence: string | undefined;
  for (const line of body.split("\n")) {
    const marker = line.match(/^\s{0,3}(`{3,}|~{3,})/)?.[1];
    if (marker) {
      if (!fence) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) fence = undefined;
      continue;
    }
    if (fence) continue;
    const ids = line.match(/^\s*::see-also\{[^}]*\bids=(?:"([^"]*)"|'([^']*)'|([^\s}]+))/);
    const list = ids?.[1] ?? ids?.[2] ?? ids?.[3];
    if (list) out.push(...list.split(/[\s,]+/).filter(Boolean));
  }
  return out;
}

function inlineLinks(bodies: readonly string[]): string[] {
  return unique(
    bodies.flatMap((body) => [...findWikilinks(body).map((link) => link.id), ...seeAlsoRefs(body)]),
  );
}

function message(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function issueFrom(error: unknown, file: string): ScanIssue {
  const text = message(error);
  const prefix = text.match(/^([^\s:]+\.(?:md|ya?ml|json)|[^\s:]+): ([\s\S]*)$/);
  if (prefix?.[1] && prefix[2]) return { file: projectPath(prefix[1]), message: prefix[2] };
  return { file, message: text };
}

async function scanEntities(
  root: string,
  issues: ScanIssue[],
): Promise<{ entries: Map<string, IndexEntry>; sources: EntitySource[] }> {
  const entries = new Map<string, IndexEntry>();
  const sources: EntitySource[] = [];
  for (const type of entityTypes) {
    const typeDir = join(root, "wiki", entityFolders[type]);
    for (const { id, dir } of await listRecordFolders(typeDir)) {
      const folderPath = projectPath(dir);
      const section = sectionIndexes[id];
      if (!idPattern.test(id) || isReservedId(id) || (section && section !== type)) {
        issues.push({
          file: folderPath,
          message: !idPattern.test(id)
            ? `"${id}" is not a valid id, use lowercase kebab-case`
            : section
              ? `"${id}" is the /${id}/ section index, only a ${section} may take it`
              : `"${id}" is a reserved id, /${id}/ is already a top-level route or file (src/schemas/reserved-ids.ts)`,
        });
        continue;
      }
      const existing = entries.get(id);
      if (existing) {
        issues.push({
          file: folderPath,
          message: `id "${id}" is already used by ${existing.folder}, ids are unique across wiki/`,
        });
        continue;
      }
      let folder: RecordFolder;
      try {
        folder = await readRecordFolder(dir, id);
      } catch (error) {
        issues.push(issueFrom(error, folderPath));
        continue;
      }
      const fm = { ...folder.index.data, ...(folder.sidecar?.data ?? {}) };
      const status = str(fm.status) ?? "draft";
      const titles: Record<string, string> = {
        [defaultLocale]: str(fm.title) ?? (status === "stub" ? titleFromId(id) : id),
      };
      const summaries: Record<string, string> = {};
      const aliases: Record<string, string[]> = { [defaultLocale]: strList(fm.aliases) };
      const summary = str(fm.summary);
      if (summary) summaries[defaultLocale] = summary;
      for (const [locale, file] of folder.translations) {
        const title = str(file.data.title);
        if (title) titles[locale] = title;
        const s = str(file.data.summary);
        if (s) summaries[locale] = s;
        if (Array.isArray(file.data.aliases)) aliases[locale] = strList(file.data.aliases);
      }
      const base = {
        id,
        type,
        folder: folderPath,
        file: projectPath(folder.index.path),
        titles,
        summaries,
        aliases,
        locales: pageLocales(folder),
        localeFiles: fileLocales(folder),
        status,
        managed: str(fm.managed),
        categories: strList(fm.categories),
        chain: str(fm.chain),
        block: num(fm.block),
        date: str(fm.date),
        ...(type === "fork" && num(fm.planned) ? { planned: num(fm.planned) } : {}),
        ...(type === "fork" && str(fm.target) ? { target: str(fm.target) } : {}),
        kind: str(fm.kind),
        series: str(fm.series),
        ...(type === "event" && recordingOf(fm) ? { recording: recordingOf(fm) } : {}),
        order: num(fm.order),
        added: str(fm.added),
        tags: tags(fm.tags),
        kinds: blockKinds(fm),
        ...lifecycleOf(fm),
        relations: storedRelations(type, fm),
        inline: inlineLinks([
          folder.index.body,
          ...[...folder.translations.values()].map((f) => f.body),
        ]),
        refs: dataRefs(type, fm),
        ...(type === "hub"
          ? {
              hub: {
                sections: Array.isArray(fm.sections) ? (fm.sections as unknown[]) : [],
                featured: strList(fm.featured),
              },
            }
          : {}),
        ...(type === "faq"
          ? {
              questions: questionEntries(
                folder.index.body,
                [...folder.translations].map(([locale, file]) => [locale, file.body] as const),
                defaultLocale,
              ),
            }
          : {}),
      };
      const entry: IndexEntry = {
        ...base,
        hash: stableHash(base),
        linkHash: stableHash({ id, type, titles, status }),
      };
      entries.set(id, entry);
      sources.push({ entry, folder });
    }
  }
  return { entries, sources };
}

function pageLocales(folder: RecordFolder): string[] {
  const own = [...folder.translations]
    .filter(([, file]) => translatesPage(folder.index.body, file.body))
    .map(([locale]) => locale)
    .sort();
  return [defaultLocale, ...own];
}

function fileLocales(folder: RecordFolder): string[] {
  return [defaultLocale, ...[...folder.translations.keys()].sort()];
}

function recordEntry(
  kind: RecordKind,
  id: string,
  collection: RecordEntry["collection"],
  file: string,
  data: Record<string, unknown>,
  extra: {
    titles?: Record<string, string>;
    summaries?: Record<string, string>;
    bodies?: string[];
    locales?: string[];
    localeFiles?: string[];
  },
): RecordEntry {
  const summary = str(data.summary);
  const base = {
    key: `${kind}/${id}`,
    id,
    kind,
    collection,
    file,
    titles: { [defaultLocale]: str(data.title) ?? id, ...(extra.titles ?? {}) },
    summaries: { ...(summary ? { [defaultLocale]: summary } : {}), ...(extra.summaries ?? {}) },
    locales: extra.locales ?? [defaultLocale],
    localeFiles: extra.localeFiles ?? [defaultLocale],
    date: str(data.date),
    status:
      kind === "video" && lifecycleOf(data).lifecycle === "retired"
        ? "gone"
        : data.unlisted === true
          ? "unlisted"
          : (str(data.status) ?? "published"),
    subkind:
      kind === "post" ? (isOpinion(tags(data.tags)) ? "opinion" : undefined) : str(data.kind),
    url: kind === "news" || kind === "resource" ? str(data.url) : undefined,
    tags: tags(data.tags),
    source:
      kind === "news" ? str(data.publisher) : kind === "video" ? str(data.channel) : undefined,
    media:
      kind === "video" && str(data.provider) && str(data.id)
        ? `${data.provider}:${data.id}`
        : undefined,
    embeds: kind === "post" ? videoEmbeds(extra.bodies ?? []) : [],
    ...(kind === "news" && str(data.language) ? { language: str(data.language) } : {}),
    ...(kind === "post" && str(data.series) ? { series: str(data.series) } : {}),
    ...(kind === "post" && num(data.part) !== undefined ? { part: num(data.part) } : {}),
    relations: storedRelations(kind, data),
    inline: inlineLinks(extra.bodies ?? []),
  };
  return { ...base, hash: stableHash(base) };
}

async function scanPosts(root: string, issues: ScanIssue[], out: RecordSource[]): Promise<void> {
  const dir = join(root, "blog");
  const seen = new Map<string, string>();
  for (const { id: slug, dir: folderDir } of await listRecordFolders(dir)) {
    const folderPath = projectPath(folderDir);
    const existing = seen.get(slug);
    if (existing) {
      issues.push({ file: folderPath, message: `slug "${slug}" is already used by ${existing}` });
      continue;
    }
    seen.set(slug, folderPath);
    if (!blogSlugPattern.test(slug)) {
      issues.push({
        file: folderPath,
        message: `"${slug}" is not a valid slug, use letters, digits, dots, hyphens and underscores`,
      });
      continue;
    }
    let folder: RecordFolder;
    try {
      folder = await readRecordFolder(folderDir, slug);
    } catch (error) {
      issues.push(issueFrom(error, folderPath));
      continue;
    }
    const titles: Record<string, string> = {};
    const summaries: Record<string, string> = {};
    for (const [locale, file] of folder.translations) {
      const title = str(file.data.title);
      if (title) titles[locale] = title;
      const summary = str(file.data.summary);
      if (summary) summaries[locale] = summary;
    }
    const files = [folder.index, ...folder.translations.values()];
    const entry = recordEntry(
      "post",
      slug,
      "blog",
      projectPath(folder.index.path),
      folder.index.data,
      {
        titles,
        summaries,
        bodies: files.map((f) => f.body),
        locales: pageLocales(folder),
        localeFiles: fileLocales(folder),
      },
    );
    out.push({
      entry,
      data: folder.index.data,
      bodies: files.map((f) => ({
        file: projectPath(f.path),
        body: f.body,
        offset: f.frontmatter.split("\n").length - 1,
      })),
      credits: folder.credits
        ? { file: projectPath(folder.credits.path), data: folder.credits.data }
        : undefined,
    });
  }
}

const dataRecords = [
  { kind: "video", collection: "videos", dir: "videos" },
  { kind: "news", collection: "news", dir: "news" },
  { kind: "resource", collection: "resources", dir: "resources" },
] as const;

async function readYamlRecords(
  dir: string,
  issues: ScanIssue[],
): Promise<{ id: string; file: string; data: Record<string, unknown> }[]> {
  const out: { id: string; file: string; data: Record<string, unknown> }[] = [];
  const seen = new Map<string, string>();
  for (const { name, path } of await listDataFiles(dir, [".yaml", ".yml"])) {
    const file = projectPath(path);
    const id = name.replace(/\.ya?ml$/, "");
    if (!idPattern.test(id)) continue;
    const existing = seen.get(id);
    if (existing) {
      issues.push({ file, message: `id "${id}" is already used by ${existing}` });
      continue;
    }
    seen.set(id, file);
    try {
      const data = parseYaml(await readFile(path, "utf8"), file);
      if (data && typeof data === "object" && !Array.isArray(data)) {
        out.push({ id, file, data: data as Record<string, unknown> });
      }
    } catch (error) {
      issues.push(issueFrom(error, file));
    }
  }
  return out;
}

async function scanDataRecords(
  root: string,
  issues: ScanIssue[],
  out: RecordSource[],
): Promise<void> {
  for (const { kind, collection, dir } of dataRecords) {
    for (const { id, file, data } of await readYamlRecords(join(root, dir), issues)) {
      out.push({ entry: recordEntry(kind, id, collection, file, data, {}), data, bodies: [] });
    }
  }
}

async function scanSeries(root: string, issues: ScanIssue[]): Promise<Map<string, SeriesEntry>> {
  const out = new Map<string, SeriesEntry>();
  for (const { id, file, data } of await readYamlRecords(join(root, "data/series"), issues)) {
    const parsed = seriesObject.safeParse(data);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        issues.push({ file, field: issue.path.join(".") || undefined, message: issue.message });
      }
      continue;
    }
    const { title, page, prefix } = parsed.data;
    out.set(id, {
      id,
      file,
      titles: title ?? {},
      ...(page ? { page } : {}),
      ...(prefix ? { prefix } : {}),
    });
  }
  return out;
}

export function buildDay(): string {
  return process.env.NEOCLASSIC_BUILD_DATE ?? new Date().toISOString().slice(0, 10);
}

export function comparableUrl(url: string): string {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) {
      if (/^(utm_|fbclid$|gclid$|ref$)/.test(key)) u.searchParams.delete(key);
    }
    u.hash = "";
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    const path = u.pathname.replace(/\/+$/, "");
    return `${host}${path}${u.search}`;
  } catch {
    return url.trim();
  }
}

/**
 * Posts dated after the build day are held back, and the daily full build publishes them when the
 * day comes.
 */
function applyModeration(
  sources: RecordSource[],
  hidden: { data: Record<string, unknown> }[],
): void {
  const items = new Set(hidden.map((h) => str(h.data.item)).filter((v): v is string => !!v));
  const urls = new Set(
    hidden
      .map((h) => str(h.data.url))
      .filter((v): v is string => !!v)
      .map(comparableUrl),
  );
  const today = buildDay();
  for (const source of sources) {
    const { entry, data } = source;
    if (entry.status === "gone") continue;
    let status = entry.status;
    if (entry.kind === "news" || entry.kind === "video") {
      const addresses = [str(data.url)];
      if (entry.kind === "video" && data.provider === "youtube" && str(data.id)) {
        addresses.push(`https://www.youtube.com/watch?v=${data.id}`);
      }
      const named = addresses.some((a) => a && urls.has(comparableUrl(a)));
      if (items.has(entry.id) || named) status = "hidden";
    } else if (entry.kind === "post" && entry.date && entry.date > today) {
      status = "scheduled";
    }
    if (status === entry.status) continue;
    const { hash: _old, ...base } = { ...entry, status };
    source.entry = { ...base, hash: stableHash(base) };
  }
}

export function isSeriesPart(entry: Pick<IndexEntry, "type" | "order" | "relations">): boolean {
  return (
    entry.type === "essay" && entry.order !== undefined && (entry.relations.partOf?.length ?? 0) > 0
  );
}

const yieldsTitle = isSeriesPart;

export async function scanContent(root: string = contentRoot()): Promise<ContentScan> {
  const issues: ScanIssue[] = [];
  const { entries, sources } = await scanEntities(root, issues);
  const recordSources: RecordSource[] = [];
  await scanPosts(root, issues, recordSources);
  await scanDataRecords(root, issues, recordSources);
  const series = await scanSeries(root, issues);
  const feedSources = (await readYamlRecords(join(root, "feeds/sources"), issues)).map(
    ({ file, data }) => ({ file, data }),
  );
  applyModeration(recordSources, await readYamlRecords(join(root, "feeds/hidden"), issues));

  const byType = new Map<EntityType, IndexEntry[]>(entityTypes.map((type) => [type, []]));
  for (const entry of entries.values()) byType.get(entry.type)?.push(entry);

  const names = new Map<string, string[]>();
  const claim = (entry: IndexEntry, values: Iterable<string>) => {
    for (const name of new Set([...values].map((v) => v.trim().toLowerCase()))) {
      const ids = names.get(name) ?? [];
      if (!ids.includes(entry.id)) names.set(name, [...ids, entry.id]);
    }
  };
  for (const entry of entries.values()) {
    claim(entry, Object.values(entry.aliases).flat());
    if (!yieldsTitle(entry)) claim(entry, Object.values(entry.titles));
  }
  for (const entry of entries.values()) {
    if (!yieldsTitle(entry)) continue;
    claim(
      entry,
      Object.values(entry.titles).filter((t) => !names.has(t.trim().toLowerCase())),
    );
  }

  const questions = new Map<string, QuestionRef>();
  for (const entry of entries.values()) {
    for (const question of entry.questions ?? []) {
      const held = questions.get(question.id);
      const taken = entries.get(question.id);
      if (held || taken) {
        issues.push({
          file: entry.file,
          message: `the question "${titleIn(question, defaultLocale)}" has the id "${question.id}", which ${
            taken ? taken.folder : `a question in ${entries.get(held?.page ?? "")?.file}`
          } already has. Give the heading its own id, ## Question {#some-id}`,
        });
        continue;
      }
      questions.set(question.id, { ...question, page: entry.id });
    }
  }

  const records = new Map(recordSources.map((s) => [s.entry.key, s.entry]));
  const typeHashes = new Map<EntityType, string>(
    [...byType].map(([type, list]) => [type, stableHash(list.map((e) => e.hash))]),
  );
  const index: ContentIndex = {
    root,
    entries,
    byType,
    records,
    series,
    names,
    questions,
    hash: stableHash([
      ...typeHashes.values(),
      ...[...records.values()].map((r) => r.hash),
      ...series.values(),
    ]),
    typeHashes,
  };
  return { index, issues, entities: sources, records: recordSources, feedSources };
}

export function formatIssue(issue: ScanIssue): string {
  return `${issue.file}: ${issue.field ? `${issue.field}: ` : ""}${issue.message}`;
}

export async function scanIndex(root: string = contentRoot()): Promise<ContentIndex> {
  const { index, issues } = await scanContent(root);
  if (issues.length) throw new Error(issues.map(formatIssue).join("\n"));
  return index;
}

type IndexCache = Map<string, Promise<ContentIndex>>;
const globalKey = Symbol.for("neoclassic.contentIndex");
const cache = (): IndexCache => {
  const g = globalThis as { [globalKey]?: IndexCache };
  g[globalKey] ??= new Map();
  return g[globalKey];
};

export function getIndex(root: string = contentRoot()): Promise<ContentIndex> {
  const memo = cache();
  let promise = memo.get(root);
  if (!promise) {
    promise = scanIndex(root);
    memo.set(root, promise);
    promise.catch(() => memo.delete(root));
  }
  return promise;
}

export function primeIndex(index: ContentIndex): void {
  cache().set(index.root, Promise.resolve(index));
}

export function invalidateIndex(root?: string): void {
  if (root) cache().delete(root);
  else cache().clear();
}

export function resolveId(
  index: Pick<ContentIndex, "entries" | "questions">,
  id: string,
): { entry: IndexEntry; question?: QuestionRef } | undefined {
  const entry = index.entries.get(id);
  if (entry) return { entry };
  const question = index.questions.get(id);
  const page = question ? index.entries.get(question.page) : undefined;
  return question && page ? { entry: page, question } : undefined;
}

export function titleIn(
  entry: { id: string; titles: Record<string, string> },
  locale: string,
): string {
  return entry.titles[locale] ?? entry.titles[defaultLocale] ?? entry.id;
}
