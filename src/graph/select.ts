// No Astro runtime here, so directives can run it while loaders render and validation can run it
// before anything loads.

import { collate } from "../i18n/locales";
import { recordKinds } from "../schemas/entity-types";
import { type Query, query as querySchema } from "../schemas/query";
import { stableHash } from "./hash";
import type { ContentGraph, GraphNode } from "./index";
import { titleIn } from "./index-scan";
import { buildsStatus, isListedStatus } from "./status";

export type SortKey = NonNullable<Query["sort"]>;

const isRecord = (kind: string) => (recordKinds as readonly string[]).includes(kind);

export const listed = (node: GraphNode): boolean => isListedStatus(node.status);

export const inLocale = (node: Pick<GraphNode, "language">, locale: string): boolean =>
  !node.language || node.language === locale;

export const retired = (node: GraphNode): boolean => node.lifecycle === "retired";

function lifecycleMatches(node: GraphNode, q: Query): boolean {
  const lifecycle = q.lifecycle;
  if (!lifecycle) return Boolean(q.relation) || !retired(node);
  return (node.lifecycle ?? "active") === lifecycle;
}

export const builds = (node: GraphNode): boolean => buildsStatus(node.status);

function hasKind(node: GraphNode, kind: string, category?: string): boolean {
  if (category) return node.kinds.includes(`${category}.${kind}`);
  return node.subkind === kind || node.kinds.some((k) => k.endsWith(`.${kind}`));
}

function defaultSort(q: Pick<Query, "type">): SortKey {
  return q.type && isRecord(q.type) ? "date" : "title";
}

function compareBy(sort: SortKey, locale: string) {
  return (a: GraphNode, b: GraphNode): number => {
    if (sort === "title") return collate(locale)(titleIn(a, locale), titleIn(b, locale));
    const av = a[sort];
    const bv = b[sort];
    if (av === undefined || bv === undefined) return av === bv ? 0 : av === undefined ? 1 : -1;
    return typeof av === "number" && typeof bv === "number"
      ? av - bv
      : String(av).localeCompare(String(bv));
  };
}

export interface SortOptions {
  sort?: SortKey;
  order?: "asc" | "desc";
  limit?: number;
  popularFirst?: boolean;
}

export function sortNodes(nodes: GraphNode[], locale: string, options: SortOptions): GraphNode[] {
  const sort = options.sort ?? "title";
  const order = options.order ?? (sort === "date" ? "desc" : "asc");
  const primary = compareBy(sort, locale);
  const byTitle = compareBy("title", locale);
  const sign = order === "desc" ? -1 : 1;
  const lead = (n: GraphNode) => (options.popularFirst && n.popular ? 0 : 1);
  const sorted = [...nodes].sort((a, b) => {
    if (lead(a) !== lead(b)) return lead(a) - lead(b);
    const p = primary(a, b);
    const missing = sort !== "title" && (a[sort] === undefined || b[sort] === undefined);
    return (missing ? p : sign * p) || byTitle(a, b) || a.key.localeCompare(b.key);
  });
  return options.limit === undefined ? sorted : sorted.slice(0, options.limit);
}

export function parseQuery(input: unknown): { query?: Query; error?: string } {
  const parsed = querySchema.safeParse(input);
  if (parsed.success) return { query: parsed.data };
  return {
    error: parsed.error.issues
      .map((i) => (i.path.length ? `${i.path.join(".")}: ${i.message}` : i.message))
      .join(", "),
  };
}

export function select(graph: ContentGraph, q: Query, locale: string): GraphNode[] {
  let pool: GraphNode[];
  if (q.relation && q.id) pool = graph.related(q.id, q.relation);
  else pool = [...graph.nodes.values()];
  const type = q.type ?? (q.category ? "project" : undefined);
  const picked = pool.filter(
    (node) =>
      listed(node) &&
      inLocale(node, locale) &&
      lifecycleMatches(node, q) &&
      (!type || node.kind === type) &&
      (!q.category || node.categories.includes(q.category)) &&
      (!q.tag || node.tags.includes(q.tag)) &&
      onChain(node, q.chain) &&
      (!q.kind || hasKind(node, q.kind, q.category)),
  );
  return sortNodes(picked, locale, {
    ...q,
    sort: q.sort ?? defaultSort({ type }),
    popularFirst: type === "project" && !q.sort,
  });
}

export function aboutNodes(graph: ContentGraph, id: string, locale: string): GraphNode[] {
  const nodes = graph.related(id, "subjectOf").filter((n) => listed(n) && inLocale(n, locale));
  return sortNodes(nodes, "en", { sort: "date" });
}

export interface TimelineOptions {
  types: readonly string[];
  from?: string;
  to?: string;
  chain?: string;
  forksOfAny?: boolean;
}

export function onChain(node: Pick<GraphNode, "chain">, chain: string | undefined): boolean {
  return !chain || !node.chain || node.chain === chain;
}

export function timelineNodes(graph: ContentGraph, options: TimelineOptions): GraphNode[] {
  const { types, from, to, chain, forksOfAny } = options;
  return [...graph.nodes.values()]
    .filter(
      (n) =>
        listed(n) &&
        types.includes(n.kind) &&
        (n.date !== undefined
          ? (!from || n.date >= from) && (!to || n.date <= to)
          : n.planned !== undefined && !to) &&
        (onChain(n, chain) || (forksOfAny === true && n.kind === "fork")),
    )
    .sort(
      (a, b) =>
        Number(a.date === undefined) - Number(b.date === undefined) ||
        (a.date ?? "").localeCompare(b.date ?? "") ||
        (a.planned ?? 0) - (b.planned ?? 0) ||
        (a.block ?? 0) - (b.block ?? 0) ||
        a.key.localeCompare(b.key),
    );
}

export function resultHash(nodes: readonly GraphNode[]): string {
  return stableHash(nodes.map((n) => [n.key, n.hash]));
}
