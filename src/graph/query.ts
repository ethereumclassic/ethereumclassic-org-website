import { type CollectionEntry, type CollectionKey, getEntry } from "astro:content";
import { collate, defaultLocale } from "../i18n/locales";
import { entryKey } from "../loaders/entry-key";
import type { NodeKind } from "../schemas/entity-types";
import type { ProjectCategory } from "../schemas/project-categories";
import type { Query } from "../schemas/query";
import { type ContentGraph, type GraphNode, getGraph, type RelationGroup } from "./index";
import { titleIn } from "./index-scan";
import {
  aboutNodes,
  inLocale,
  parseQuery,
  retired,
  type SortOptions,
  select,
  type TimelineOptions,
  timelineNodes,
} from "./select";

type NodeCollection = GraphNode["collection"];
export type NodeEntry = CollectionEntry<NodeCollection>;

export interface QueryItem {
  node: GraphNode;
  entry: NodeEntry;
  locale: string;
  fallback: boolean;
  title: string;
  url: string;
  stub: boolean;
}

export interface QueryOptions extends SortOptions {
  locale?: string;
}

const localised = (collection: NodeCollection) =>
  collection !== "videos" && collection !== "news" && collection !== "resources";

async function entryFor(
  node: GraphNode,
  locale: string,
): Promise<{ entry: NodeEntry; fallback: boolean }> {
  const collection = node.collection as CollectionKey;
  const fallback = locale !== defaultLocale && !node.locales.includes(locale);
  // Only look up locales that have their own file, since every miss costs a lookup and a build log
  // warning, thousands per locale.
  const ownFile = node.localeFiles?.includes(locale) ?? true;
  if (localised(node.collection) && locale !== defaultLocale && ownFile) {
    const own = await getEntry(collection, entryKey(node.id, locale));
    if (own) return { entry: own as NodeEntry, fallback };
  }
  const english = await getEntry(collection, node.id);
  if (!english) {
    throw new Error(`${node.file}: no ${node.collection} entry for "${node.id}"`);
  }
  return { entry: english as NodeEntry, fallback: locale !== defaultLocale };
}

const itemCache = new WeakMap<ContentGraph, Map<string, Promise<QueryItem>>>();

function resolveNode(graph: ContentGraph, node: GraphNode, locale: string): Promise<QueryItem> {
  let items = itemCache.get(graph);
  if (!items) {
    items = new Map();
    itemCache.set(graph, items);
  }
  const key = `${locale} ${node.key}`;
  let item = items.get(key);
  if (!item) {
    item = entryFor(node, locale).then(({ entry, fallback }) => ({
      node,
      entry,
      locale,
      fallback,
      title: titleIn(node, locale),
      url: graph.url(node, locale),
      stub: node.stub,
    }));
    items.set(key, item);
  }
  return item;
}

export async function resolveNodes(
  graph: ContentGraph,
  nodes: readonly GraphNode[],
  locale: string = defaultLocale,
): Promise<QueryItem[]> {
  return Promise.all(nodes.map((node) => resolveNode(graph, node, locale)));
}

export async function runQuery(input: unknown, options: QueryOptions = {}): Promise<QueryItem[]> {
  const { query, error } = parseQuery(input);
  if (!query) throw new Error(`invalid query ${JSON.stringify(input)}: ${error}`);
  const locale = options.locale ?? defaultLocale;
  const graph = await getGraph();
  const { locale: _, ...sort } = options;
  return resolveNodes(graph, select(graph, { ...query, ...sort } as Query, locale), locale);
}

export function byType(type: NodeKind, options: QueryOptions = {}): Promise<QueryItem[]> {
  return runQuery({ type }, options);
}

export function byCategory(
  category: ProjectCategory,
  options: QueryOptions = {},
): Promise<QueryItem[]> {
  return runQuery({ type: "project", category }, options);
}

export async function related(
  id: string,
  relation: string,
  options: QueryOptions = {},
): Promise<QueryItem[]> {
  return runQuery({ relation, id }, options);
}

export async function about(id: string, options: QueryOptions = {}): Promise<QueryItem[]> {
  const graph = await getGraph();
  const locale = options.locale ?? defaultLocale;
  const nodes = aboutNodes(graph, id, locale);
  return resolveNodes(graph, options.limit ? nodes.slice(0, options.limit) : nodes, locale);
}

export async function timeline(
  options: TimelineOptions & { locale?: string },
): Promise<QueryItem[]> {
  const graph = await getGraph();
  return resolveNodes(graph, timelineNodes(graph, options), options.locale);
}

export async function listedIn(id: string, options: QueryOptions = {}): Promise<QueryItem[]> {
  const graph = await getGraph();
  const locale = options.locale ?? defaultLocale;
  const pick = (g: ContentGraph, input: unknown) => {
    const { query } = parseQuery(input);
    return query ? select(g, query, locale) : [];
  };
  const hubs = graph
    .listedIn(id, pick)
    .sort((a, b) => collate(locale)(titleIn(a, locale), titleIn(b, locale)));
  return resolveNodes(graph, hubs, locale);
}

export async function backlinks(id: string, options: QueryOptions = {}): Promise<QueryItem[]> {
  const graph = await getGraph();
  return resolveNodes(graph, graph.backlinks(id), options.locale);
}

export async function seeAlso(
  id: string,
  options: QueryOptions & { limit?: number } = {},
): Promise<QueryItem[]> {
  const graph = await getGraph();
  return resolveNodes(graph, graph.seeAlso(id, options.limit), options.locale);
}

export interface ResolvedRelationGroup extends Omit<RelationGroup, "nodes"> {
  items: QueryItem[];
}

export async function relationGroups(
  id: string,
  options: QueryOptions = {},
): Promise<ResolvedRelationGroup[]> {
  const graph = await getGraph();
  const locale = options.locale ?? defaultLocale;
  return Promise.all(
    graph.relationGroups(id).map(async ({ nodes, ...group }) => ({
      ...group,
      items: await resolveNodes(
        graph,
        nodes.filter((n) => inLocale(n, locale)),
        locale,
      ),
    })),
  );
}

export async function stubs(options: QueryOptions = {}): Promise<QueryItem[]> {
  const graph = await getGraph();
  const nodes = [...graph.nodes.values()].filter((n) => n.stub && !retired(n));
  const locale = options.locale ?? defaultLocale;
  return resolveNodes(
    graph,
    nodes.sort((a, b) => collate(locale)(titleIn(a, locale), titleIn(b, locale))),
    locale,
  );
}

export interface HubSection {
  title: string;
  description?: string;
  query: Query;
  items: QueryItem[];
}

export interface ResolvedHub {
  featured: QueryItem[];
  sections: HubSection[];
}

export async function resolveHub(
  hub: {
    data: {
      featured: readonly string[];
      sections: readonly { title: string; description?: string; query: Query }[];
    };
  },
  options: QueryOptions = {},
): Promise<ResolvedHub> {
  const graph = await getGraph();
  const locale = options.locale ?? defaultLocale;
  const featuredNodes = hub.data.featured
    .map((id) => graph.node(id))
    .filter((n): n is GraphNode => n !== undefined && !retired(n));
  return {
    featured: await resolveNodes(graph, featuredNodes, locale),
    sections: await Promise.all(
      hub.data.sections.map(async (section) => ({
        title: section.title,
        ...(section.description ? { description: section.description } : {}),
        query: section.query,
        items: await resolveNodes(graph, select(graph, section.query, locale), locale),
      })),
    ),
  };
}

export function stubBanner(entry: { data: { status?: string }; filePath?: string }): {
  stub: boolean;
  file?: string;
} {
  return { stub: entry.data.status === "stub", file: entry.filePath };
}
