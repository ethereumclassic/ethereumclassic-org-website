import type { ContentGraph } from "../graph/index";
import { forceLayout } from "../graph/layout";
import type { LocalGraphOptions } from "../graph/local";
import { graphJson } from "./catalog";

export interface AtlasNode {
  key: string;
  title: string;
  kind: string;
  url: string;
  x: number;
  y: number;
  stub?: true;
}

export interface AtlasJson {
  nodes: AtlasNode[];
  edges: ([number, number] | [number, number, 1])[];
}

const ticks = 400;

const memo = new WeakMap<ContentGraph, Map<string, AtlasJson>>();

export function atlasJson(
  graph: ContentGraph,
  site: string,
  listings: LocalGraphOptions["listings"],
  locale = "en",
): AtlasJson {
  let byGraph = memo.get(graph);
  if (!byGraph) {
    byGraph = new Map();
    memo.set(graph, byGraph);
  }
  const id = `${site}\u0000${locale}`;
  const found = byGraph.get(id);
  if (found) return found;
  const atlas = buildAtlas(graph, site, listings, locale);
  byGraph.set(id, atlas);
  return atlas;
}

function buildAtlas(
  graph: ContentGraph,
  site: string,
  listings: LocalGraphOptions["listings"],
  locale: string,
): AtlasJson {
  const doc = graphJson(graph, site, locale);
  const pages = doc.nodes.filter((n) => typeof n["@id"] === "string");
  const at = new Map(pages.map((n, i) => [String(n.key), i]));
  const edges: AtlasJson["edges"] = [];
  const seen = new Set<string>();
  const add = (from: string, to: string, listing: boolean) => {
    const a = at.get(from);
    const b = at.get(to);
    if (a === undefined || b === undefined || a === b) return;
    const id = a < b ? `${a}:${b}` : `${b}:${a}`;
    if (seen.has(id)) return;
    seen.add(id);
    edges.push(listing ? [a, b, 1] : [a, b]);
  };
  for (const e of doc.edges) add(e.from, e.to, false);
  for (const n of pages) {
    if (n.kind !== "hub") continue;
    for (const member of listings.membersOf(String(n.key))) add(String(n.key), member.key, true);
  }
  edges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const coords = forceLayout(
    pages.length,
    edges.map((e) => [e[0], e[1]] as const),
    { ticks, distance: 28, charge: -26, gravity: 0.04 },
  );
  return {
    nodes: pages.map((n, i) => {
      const url = new URL(String(n.url));
      return {
        key: String(n.key),
        title: String(n.title),
        kind: String(n.kind),
        url: url.pathname,
        x: coords[i][0],
        y: coords[i][1],
        ...(n.status === "stub" ? { stub: true as const } : {}),
      };
    }),
    edges,
  };
}
