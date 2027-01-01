import type { ContentGraph, GraphNode } from "../graph/index";
import type { ContentIndex } from "../graph/index-scan";
import { titleIn } from "../graph/index-scan";
import { entityId, nodeId } from "../graph/jsonld";
import { listed } from "../graph/select";
import { collate } from "../i18n/locales";
import { type EntityType, entityTypes, isEntityType } from "../schemas/entity-types";
import { absolute, twinPath } from "./twin";

export const inLlms = (node: GraphNode): boolean =>
  isEntityType(node.kind) && node.status !== "stub" && listed(node);

export interface LlmsOptions {
  site: string;
  locale: string;
  typeLabels: Record<EntityType, string>;
  title: string;
  summary: string;
  startHereLabel?: string;
}

export const startHere = [
  "researcher-faqs",
  "clients",
  "wallets",
  "exchanges",
  "ecips",
  "mining",
  "development",
] as const;

export function llmsGroups(
  graph: ContentGraph,
  locale: string,
): { type: EntityType; nodes: GraphNode[] }[] {
  return entityTypes
    .map((type) => ({
      type,
      nodes: [...graph.nodes.values()]
        .filter((n) => n.kind === type && inLlms(n))
        .sort((a, b) => collate(locale)(titleIn(a, locale), titleIn(b, locale))),
    }))
    .filter((g) => g.nodes.length > 0);
}

export function llmsTxt(graph: ContentGraph, options: LlmsOptions): string {
  const { site, locale } = options;
  const lines = [`# ${options.title}`, "", `> ${options.summary}`, ""];
  lines.push(
    "Every page below has a Markdown twin at its address plus `.md`, and a client sending `Accept: text/markdown` gets the twin from the page address itself.",
    "",
  );
  const item = (node: GraphNode) => {
    const summary = node.summaries[locale] ?? node.summaries.en;
    const url = absolute(twinPath(graph.url(node, locale)), site);
    return `- [${titleIn(node, locale)}](${url})${summary ? `: ${summary}` : ""}`;
  };
  const first = startHere
    .map((id) => graph.node(id))
    .filter((n): n is GraphNode => n !== undefined && listed(n));
  if (first.length > 0) {
    lines.push(`## ${options.startHereLabel ?? "Start Here"}`, "", ...first.map(item), "");
  }
  for (const { type, nodes } of llmsGroups(graph, locale)) {
    lines.push(`## ${options.typeLabels[type]}`, "", ...nodes.map(item), "");
  }
  lines.push(
    "## Optional",
    "",
    `- [Full text](${absolute("/llms-full.txt", site)}): every page above in one file`,
    `- [Graph](${absolute("/graph.json", site)}): every node and relation as JSON`,
    `- [Entities](${absolute("/entities.jsonl", site)}): one JSON line per entity page`,
    `- [Schemas](${absolute("/schemas/project.json", site)}): JSON Schema per type at /schemas/<type>.json`,
    `- [News feed](${absolute("/rss.xml", site)}): posts and videos as RSS`,
    "",
  );
  return lines.join("\n");
}

function seriesFields(graph: ContentGraph, key: string): { series?: string; part?: number } {
  const series = graph.seriesOf(key);
  return series ? { series: series.id, part: series.part } : {};
}

export interface GraphJson {
  site: string;
  nodes: Record<string, unknown>[];
  edges: { from: string; to: string; relation: string; inline: boolean }[];
}

export function graphJson(graph: ContentGraph, site: string, locale = "en"): GraphJson {
  const nodes = [...graph.nodes.values()].filter(listed).sort((a, b) => a.key.localeCompare(b.key));
  const keep = new Set(nodes.map((n) => n.key));
  return {
    site,
    nodes: nodes.map((n) => {
      const page = n.externalUrl === undefined;
      const summary = n.summaries[locale] ?? n.summaries.en;
      return {
        key: n.key,
        id: n.id,
        kind: n.kind,
        ...(page ? { "@id": nodeId(site, n) } : {}),
        title: titleIn(n, locale),
        ...(summary ? { summary } : {}),
        status: n.status,
        url: absolute(graph.url(n, locale), site),
        ...(page ? { markdown: absolute(twinPath(graph.url(n, locale)), site) } : {}),
        ...(n.date ? { date: n.date } : {}),
        ...(n.subkind ? { subkind: n.subkind } : {}),
        ...(n.categories.length ? { categories: n.categories } : {}),
        ...(n.tags.length ? { tags: n.tags } : {}),
        ...(n.chain ? { chain: n.chain } : {}),
        ...(n.block !== undefined ? { block: n.block } : {}),
        ...(n.source ? { source: n.source } : {}),
        ...(n.language ? { language: n.language } : {}),
        ...seriesFields(graph, n.key),
      };
    }),
    edges: graph.edges
      .filter((e) => keep.has(e.from) && keep.has(e.to))
      .map((e) => ({ from: e.from, to: e.to, relation: e.relation, inline: e.inline }))
      .sort(
        (a, b) =>
          a.from.localeCompare(b.from) ||
          a.relation.localeCompare(b.relation) ||
          a.to.localeCompare(b.to),
      ),
  };
}

export function entityLines(
  graph: ContentGraph,
  index: ContentIndex,
  site: string,
  sameAs: (id: string) => readonly string[],
  locale = "en",
): string[] {
  return [...graph.nodes.values()]
    .filter((n) => isEntityType(n.kind) && listed(n))
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((n) => {
      const entry = index.entries.get(n.id);
      const aliases = entry?.aliases[locale] ?? entry?.aliases.en ?? [];
      const summary = n.summaries[locale] ?? n.summaries.en;
      const relations: Record<string, string[]> = {};
      for (const group of graph.relationGroups(n.key)) {
        const keys = group.nodes.filter(listed).map((r) => r.key);
        if (keys.length > 0) relations[group.name] = keys;
      }
      const links = sameAs(n.id);
      return JSON.stringify({
        "@id": entityId(site, n.id),
        id: n.id,
        type: n.kind,
        title: titleIn(n, locale),
        ...(aliases.length ? { aliases } : {}),
        ...(summary ? { summary } : {}),
        status: n.status,
        url: absolute(graph.url(n, locale), site),
        markdown: absolute(twinPath(graph.url(n, locale)), site),
        ...(n.date ? { date: n.date } : {}),
        ...(n.categories.length ? { categories: n.categories } : {}),
        ...(n.tags.length ? { tags: n.tags } : {}),
        ...seriesFields(graph, n.key),
        ...(links.length ? { sameAs: links } : {}),
        ...(Object.keys(relations).length ? { relations } : {}),
      });
    });
}
