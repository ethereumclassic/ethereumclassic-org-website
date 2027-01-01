// The page and its incremental-build cache key (src/layouts/cache-key.ts) both call these, so the
// key covers every neighbour the page shows.

import type { ContentGraph, GraphNode } from "../../graph/index";
import { getGraph } from "../../graph/index";
import { listed } from "../../graph/select";
import { type SeriesProps, seriesInfoProps, seriesProps } from "../../layouts/entity-data";
import { type LinkItem, nodeLink } from "./items";
import { readNext } from "./reading-order";

export interface EntityExtras {
  series: { parent?: LinkItem; previous?: LinkItem; next?: LinkItem };
  seriesInfo?: SeriesProps;
  continueReading?: LinkItem;
}

async function continueReadingFor(node: GraphNode, locale: string): Promise<LinkItem | undefined> {
  const id = readNext(node.id);
  if (!id) return undefined;
  const graph = await getGraph();
  const next = [...graph.nodes.values()].find((n) => n.id === id && n.kind !== "post" && listed(n));
  return next ? nodeLink(graph, next, locale) : undefined;
}

async function seriesFor(node: GraphNode, locale: string): Promise<EntityExtras["series"]> {
  const series = await seriesProps(node.key, locale);
  if (series.previous || series.next || (node.kind !== "fork" && node.kind !== "event")) {
    return series;
  }
  if (!node.date) return series;
  const graph = await getGraph();
  const line = datedLine(graph, node);
  const i = line.findIndex((n) => n.key === node.key);
  const link = (n: GraphNode | undefined) => (n ? nodeLink(graph, n, locale) : undefined);
  const previous = i > 0 ? link(line[i - 1]) : undefined;
  const next = i >= 0 ? link(line[i + 1]) : undefined;
  return { ...series, ...(previous ? { previous } : {}), ...(next ? { next } : {}) };
}

export async function entityExtras(node: GraphNode, locale: string): Promise<EntityExtras> {
  const continueReading = await continueReadingFor(node, locale);
  const seriesInfo = await seriesInfoProps(node.key, locale);
  return {
    series: await seriesFor(node, locale),
    ...(seriesInfo ? { seriesInfo } : {}),
    ...(continueReading ? { continueReading } : {}),
  };
}

const lines = new WeakMap<object, Map<string, GraphNode[]>>();

function datedLine(graph: ContentGraph, node: GraphNode): GraphNode[] {
  let byLine = lines.get(graph);
  if (!byLine) {
    byLine = new Map();
    lines.set(graph, byLine);
  }
  const id = `${node.kind} ${node.kind === "fork" ? (node.chain ?? "") : ""}`;
  let line = byLine.get(id);
  if (!line) {
    line = [...graph.nodes.values()]
      .filter(
        (n) =>
          n.kind === node.kind &&
          n.date &&
          listed(n) &&
          (node.kind !== "fork" || n.chain === node.chain),
      )
      .sort((a, b) => (a.date ?? "").localeCompare(b.date ?? "") || a.id.localeCompare(b.id));
    byLine.set(id, line);
  }
  return line;
}
