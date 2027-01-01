import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { parse } from "yaml";
import { contentRoot } from "../content-root";
import { type ContentGraph, type GraphNode, graphOf } from "../graph/index";
import { type ContentIndex, getIndex } from "../graph/index-scan";
import { parseQuery, select } from "../graph/select";
import { buildsStatus } from "../graph/status";
import { defaultLocale } from "../i18n/locales";
import { entityPath, pagePath } from "../links/page-path";
import { splitFrontmatter } from "../loaders/frontmatter";
import revisions from "./revisions.json";

const isoDay = /^\d{4}-\d{2}-\d{2}$/;
const revisionDates = revisions.pages as Record<string, string>;

export function latest(dates: readonly unknown[]): string | undefined {
  let best: string | undefined;
  for (const d of dates) {
    const day = d instanceof Date ? d.toISOString().slice(0, 10) : d;
    if (typeof day === "string" && isoDay.test(day) && (!best || day > best)) best = day;
  }
  return best;
}

export function creditDays(credits: unknown): unknown[] {
  if (!Array.isArray(credits)) return [];
  return credits.flatMap((c) => (c && typeof c === "object" ? [c.from, c.to] : []));
}

export function creditDates(file: string): string[] {
  const path = resolve(dirname(file), "credits.yaml");
  if (!existsSync(path)) return [];
  return creditDays(parse(readFileSync(path, "utf8")) as unknown).filter(
    (d): d is string => typeof d === "string",
  );
}

export interface PageInfo {
  lastmod?: string;
  locales: readonly string[];
  listed: boolean;
}

function nodePath(node: GraphNode): string | undefined {
  return node.externalUrl ? undefined : pagePath(node.kind, node.id);
}

export function hubMembers(graph: ContentGraph, hub: GraphNode): GraphNode[] {
  if (!hub.hub) return [];
  const out = new Map<string, GraphNode>();
  for (const id of hub.hub.featured) {
    const node = graph.node(id);
    if (node) out.set(node.key, node);
  }
  for (const section of hub.hub.sections) {
    const { query } = parseQuery((section as { query?: unknown } | null)?.query);
    if (!query) continue;
    for (const node of select(graph, query, defaultLocale)) out.set(node.key, node);
  }
  out.delete(hub.key);
  return [...out.values()];
}

export function pageInfo(index: ContentIndex, cwd = process.cwd()): Map<string, PageInfo> {
  const out = new Map<string, PageInfo>();
  for (const entry of index.entries.values()) {
    const revisionDate = entry.file.startsWith("content/wiki/")
      ? revisionDates[entry.id]
      : undefined;
    out.set(entityPath(entry.id), {
      lastmod: latest([...creditDates(resolve(cwd, entry.file)), revisionDate]),
      locales: entry.locales,
      listed: true,
    });
  }
  for (const record of index.records.values()) {
    const path = buildsStatus(record.status) ? pagePath(record.kind, record.id) : undefined;
    if (!path) continue;
    const file = resolve(cwd, record.file);
    const dates: unknown[] = [record.date];
    if (record.kind === "post") {
      dates.push(...creditDates(file));
      const { data } = splitFrontmatter(readFileSync(file, "utf8"), record.file);
      dates.push(data.updated);
    }
    out.set(path, {
      lastmod: latest(dates),
      locales: record.locales,
      listed: record.status !== "pending" && record.status !== "unlisted",
    });
  }
  const graph = graphOf(index);
  for (const node of graph.nodes.values()) {
    if (node.kind !== "hub") continue;
    const path = entityPath(node.id);
    const info = out.get(path);
    if (!info) continue;
    const members = hubMembers(graph, node).map((m) => {
      const own = nodePath(m);
      return own ? out.get(own)?.lastmod : m.date;
    });
    out.set(path, { ...info, lastmod: latest([info.lastmod, ...members]) });
  }
  return out;
}

let cached: { index: ContentIndex; info: Map<string, PageInfo> } | undefined;

export async function sitePageInfo(): Promise<Map<string, PageInfo>> {
  const index = await getIndex(contentRoot());
  if (cached?.index !== index) cached = { index, info: pageInfo(index) };
  return cached.info;
}

export async function lastmodOf(englishPath: string): Promise<string | undefined> {
  return (await sitePageInfo()).get(englishPath)?.lastmod;
}
