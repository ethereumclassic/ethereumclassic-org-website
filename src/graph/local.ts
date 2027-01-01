import { collate, defaultLocale } from "../i18n/locales";
import type { ContentGraph, GraphNode } from "./index";
import { titleIn } from "./index-scan";
import { forceLayout } from "./layout";
import { relationByName } from "./relations";
import { builds, listed, parseQuery, select } from "./select";

export interface LocalGraphNode {
  key: string;
  kind: string;
  title: string;
  url: string;
  hop: number;
  via: string;
  stub: boolean;
  parent?: number;
  x: number;
  y: number;
}

export interface LocalGraphEdge {
  source: number;
  target: number;
}

export interface LocalGraphData {
  nodes: LocalGraphNode[];
  edges: LocalGraphEdge[];
  omitted: number;
}

export interface LocalGraphOptions {
  locale: string;
  listings: { hubsOf: (key: string) => GraphNode[]; membersOf: (key: string) => GraphNode[] };
  firstHop?: number;
  total?: number;
  secondHopBelow?: number;
}

const listingsCache = new WeakMap<ContentGraph, Map<string, LocalGraphOptions["listings"]>>();

export function hubListings(graph: ContentGraph, locale: string): LocalGraphOptions["listings"] {
  let byLocale = listingsCache.get(graph);
  if (!byLocale) {
    byLocale = new Map();
    listingsCache.set(graph, byLocale);
  }
  let found = byLocale.get(locale);
  if (!found) {
    const made = makeListings(graph, locale);
    const members = new Map<string, GraphNode[]>();
    found = {
      hubsOf: made.hubsOf,
      membersOf: (key) => {
        let list = members.get(key);
        if (!list) {
          list = made.membersOf(key);
          members.set(key, list);
        }
        return list;
      },
    };
    byLocale.set(locale, found);
  }
  return found;
}

function makeListings(graph: ContentGraph, locale: string): LocalGraphOptions["listings"] {
  const pick = (g: ContentGraph, input: unknown) => {
    const { query } = parseQuery(input);
    return query ? select(g, query, locale) : [];
  };
  return {
    hubsOf: (key) => graph.listedIn(key, pick),
    membersOf: (key) => {
      const hub = graph.node(key)?.hub;
      if (!hub) return [];
      const found = new Map<string, GraphNode>();
      for (const id of hub.featured) {
        const node = graph.node(id);
        if (node) found.set(node.key, node);
      }
      for (const section of hub.sections) {
        const query = (section as { query?: unknown } | null)?.query;
        for (const node of pick(graph, query)) found.set(node.key, node);
      }
      found.delete(key);
      return [...found.values()];
    },
  };
}

const degrees = new WeakMap<ContentGraph, Map<string, number>>();

function degreeIn(graph: ContentGraph, key: string): number {
  let byKey = degrees.get(graph);
  if (!byKey) {
    byKey = new Map();
    degrees.set(graph, byKey);
  }
  let n = byKey.get(key);
  if (n === undefined) {
    n = graph.neighbours(key).size;
    byKey.set(key, n);
  }
  return n;
}

export const drawable = (node: GraphNode | undefined): node is GraphNode =>
  node !== undefined && node.externalUrl === undefined && listed(node) && builds(node);

const kindRank = (node: GraphNode) => (node.kind === "post" || node.kind === "video" ? 1 : 0);

interface Link {
  node: GraphNode;
  label: string;
}

function labelOf(relation: string, outgoing: boolean): string {
  if (relation === "listedIn") return outgoing ? "Listed in" : "Lists";
  const r = relationByName.get(relation);
  if (!r) return relation;
  if (relation === "mentions") return outgoing ? "Links to" : "Linked from";
  return outgoing || r.inverse === r.name ? r.label : r.inverseLabel;
}

function edgeNeighbours(graph: ContentGraph, key: string): Map<string, Link> {
  const out = new Map<string, Link>();
  for (const e of graph.outgoing(key)) {
    const node = graph.node(e.to);
    if (drawable(node) && !out.has(node.key))
      out.set(node.key, { node, label: labelOf(e.relation, true) });
  }
  for (const e of graph.incoming(key)) {
    const node = graph.node(e.from);
    if (drawable(node) && !out.has(node.key))
      out.set(node.key, { node, label: labelOf(e.relation, false) });
  }
  return out;
}

/**
 * Nodes are chosen and laid out by English titles so every language draws the same picture and a
 * build lays it out once.
 */
export function localGraph(
  graph: ContentGraph,
  key: string,
  options: LocalGraphOptions,
): LocalGraphData | undefined {
  const {
    locale,
    listings,
    firstHop = 24,
    total = 80,
    secondHopBelow = Number.POSITIVE_INFINITY,
  } = options;
  const centre = graph.node(key);
  if (!centre) return undefined;
  const degree = (k: string) => degreeIn(graph, k);
  const rankIn = (lang: string) => (a: Link, b: Link) =>
    kindRank(a.node) - kindRank(b.node) ||
    degree(b.node.key) - degree(a.node.key) ||
    collate(lang)(titleIn(a.node, lang), titleIn(b.node, lang)) ||
    a.node.key.localeCompare(b.node.key);
  const rank = rankIn(defaultLocale);

  const first = edgeNeighbours(graph, key);
  for (const hub of listings.hubsOf(key)) {
    if (drawable(hub) && !first.has(hub.key))
      first.set(hub.key, { node: hub, label: labelOf("listedIn", true) });
  }
  for (const member of listings.membersOf(key)) {
    if (drawable(member) && !first.has(member.key))
      first.set(member.key, { node: member, label: labelOf("listedIn", false) });
  }
  first.delete(key);
  if (first.size === 0) return undefined;

  const firstRanked = [...first.values()].sort(rank);
  const chosen: { link: Link; hop: number; count: number; parent?: string }[] = [
    { link: { node: centre, label: "" }, hop: 0, count: 0 },
    ...firstRanked.slice(0, firstHop).map((link) => ({ link, hop: 1, count: 0 })),
  ];
  let omitted = Math.max(0, firstRanked.length - firstHop);

  if (firstRanked.length < secondHopBelow) {
    const seen = new Set(chosen.map((c) => c.link.node.key));
    const second = new Map<string, { link: Link; count: number; parent: string }>();
    for (const { link } of chosen.slice(1)) {
      for (const [k, next] of edgeNeighbours(graph, link.node.key)) {
        if (seen.has(k)) continue;
        const found = second.get(k);
        if (found) found.count += 1;
        else second.set(k, { link: next, count: 1, parent: link.node.key });
      }
    }
    const ranked = [...second.values()].sort((a, b) => b.count - a.count || rank(a.link, b.link));
    const room = Math.max(0, total - chosen.length);
    for (const found of ranked.slice(0, room)) chosen.push({ ...found, hop: 2 });
    omitted += Math.max(0, ranked.length - room);
  }

  const keys = chosen.map((c) => c.link.node.key);
  const at = new Map(keys.map((k, i) => [k, i]));
  const edges: LocalGraphEdge[] = [];
  const pair = new Set<string>();
  const add = (a: number | undefined, b: number | undefined) => {
    if (a === undefined || b === undefined || a === b) return;
    const id = a < b ? `${a}:${b}` : `${b}:${a}`;
    if (pair.has(id)) return;
    pair.add(id);
    edges.push({ source: a, target: b });
  };
  for (const k of keys) {
    for (const e of graph.outgoing(k)) add(at.get(k), at.get(e.to));
  }
  for (const hub of listings.hubsOf(key)) add(at.get(hub.key), 0);
  for (const member of listings.membersOf(key)) add(0, at.get(member.key));
  edges.sort((a, b) => a.source - b.source || a.target - b.target);

  const coords = forceLayout(
    keys.length,
    edges.map((e) => [e.source, e.target] as const),
    { pinned: 0, distance: 60, charge: -140, gravity: 0.08 },
  );
  const inLocale = rankIn(locale);
  const order = chosen
    .map((_, i) => i)
    .sort((i, j) => {
      const [a, b] = [chosen[i], chosen[j]];
      return a.hop - b.hop || b.count - a.count || inLocale(a.link, b.link);
    });
  const place = new Map(order.map((from, to) => [from, to]));
  const placed = (i: number) => place.get(i) as number;
  return {
    nodes: order.map((i) => {
      const { link, hop, parent } = chosen[i];
      return {
        key: link.node.key,
        kind: link.node.kind,
        title: titleIn(link.node, locale),
        url: graph.url(link.node, locale),
        hop,
        via: link.label,
        stub: link.node.stub,
        ...(parent !== undefined ? { parent: placed(at.get(parent) as number) } : {}),
        x: coords[i][0],
        y: coords[i][1],
      };
    }),
    edges: edges.map((e) => ({ source: placed(e.source), target: placed(e.target) })),
    omitted,
  };
}
