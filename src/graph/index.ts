// The graph is built from the index scan, not the collections, because directives need it while
// the loaders are still running.

import { defaultLocale } from "../i18n/locales";
import { localizePath } from "../i18n/paths";
import { entityPath, pagePath } from "../links/page-path";
import { type EntityType, isEntityType, type NodeKind } from "../schemas/entity-types";
import { callPart } from "./calls";
import {
  type ContentIndex,
  getIndex,
  type IndexEntry,
  resolveId,
  type SeriesEntry,
  titleIn,
} from "./index-scan";
import type { QuestionRef } from "./questions";
import {
  allowsTarget,
  isSymmetric,
  type Relation,
  type RelationName,
  relationByInverse,
  relationByName,
} from "./relations";
import { listed } from "./select";

export interface GraphNode {
  key: string;
  id: string;
  kind: NodeKind;
  collection: EntityType | "blog" | "videos" | "news" | "resources";
  file: string;
  titles: Record<string, string>;
  summaries: Record<string, string>;
  locales: readonly string[];
  localeFiles?: readonly string[];
  status: string;
  stub: boolean;
  categories: readonly string[];
  chain?: string;
  block?: number;
  date?: string;
  planned?: number;
  target?: string;
  order?: number;
  added?: string;
  subkind?: string;
  tags: readonly string[];
  kinds: readonly string[];
  lifecycle?: string;
  lifecycleSince?: string;
  reported?: boolean;
  popular?: boolean;
  source?: string;
  language?: string;
  media?: string;
  recording?: string;
  embeds: readonly string[];
  ownTitles?: Record<string, string>;
  series?: string;
  part?: number;
  hub?: { sections: readonly unknown[]; featured: readonly string[] };
  externalUrl?: string;
  hash: string;
}

export interface Edge {
  from: string;
  to: string;
  relation: RelationName;
  inline: boolean;
}

export interface RelationGroup {
  name: string;
  relation: Relation;
  inverse: boolean;
  label: string;
  nodes: GraphNode[];
}

export interface SeriesInfo {
  id: string;
  titles: Record<string, string>;
  page?: GraphNode;
  parts: { node: GraphNode; part: number }[];
  part: number;
  previous?: GraphNode;
  next?: GraphNode;
}

const isEntity = (node: GraphNode) => isEntityType(node.kind);

const largeHub = 12;

export class ContentGraph {
  readonly nodes: ReadonlyMap<string, GraphNode>;
  readonly edges: readonly Edge[];
  private readonly out = new Map<string, Edge[]>();
  private readonly in = new Map<string, Edge[]>();
  private readonly byMedia = new Map<string, string>();
  private readonly goneMedia: ReadonlySet<string>;
  private listedInCache?: Map<string, string[]>;
  readonly seriesDefs: ReadonlyMap<string, SeriesEntry>;
  readonly questions: ReadonlyMap<string, QuestionRef>;

  constructor(
    nodes: Iterable<GraphNode>,
    edges: Iterable<Edge>,
    seriesDefs: ReadonlyMap<string, SeriesEntry> = new Map(),
    questions: ReadonlyMap<string, QuestionRef> = new Map(),
    gone: Iterable<string> = [],
  ) {
    this.goneMedia = new Set(gone);
    this.seriesDefs = seriesDefs;
    this.questions = questions;
    this.nodes = new Map([...nodes].map((n) => [n.key, n]));
    const kept: Edge[] = [];
    const seen = new Map<string, Edge>();
    for (const edge of edges) {
      if (!this.nodes.has(edge.from) || !this.nodes.has(edge.to) || edge.from === edge.to) continue;
      const id = `${edge.from}\u0000${edge.relation}\u0000${edge.to}`;
      const existing = seen.get(id);
      if (existing) {
        if (!edge.inline) existing.inline = false;
        continue;
      }
      const copy = { ...edge };
      seen.set(id, copy);
      kept.push(copy);
    }
    this.edges = kept;
    for (const edge of kept) {
      this.out.set(edge.from, [...(this.out.get(edge.from) ?? []), edge]);
      this.in.set(edge.to, [...(this.in.get(edge.to) ?? []), edge]);
    }
    for (const node of this.nodes.values()) {
      if (node.media && node.status !== "hidden" && !this.byMedia.has(node.media)) {
        this.byMedia.set(node.media, node.key);
      }
    }
  }

  videoFor(provider: string, id: string): GraphNode | undefined {
    const key = this.byMedia.get(`${provider}:${id}`);
    return key ? this.nodes.get(key) : undefined;
  }

  videoGone(provider: string, id: string): boolean {
    return this.goneMedia.has(`${provider}:${id}`);
  }

  embeddedIn(key: string): GraphNode[] {
    const media = this.nodes.get(key)?.media;
    if (!media) return [];
    return [...this.nodes.values()]
      .filter((n) => n.kind === "post" && n.embeds.includes(media))
      .sort((a, b) => (a.date ?? "").localeCompare(b.date ?? "") || a.key.localeCompare(b.key));
  }

  node(key: string): GraphNode | undefined {
    return this.nodes.get(key);
  }

  outgoing(key: string, relation?: string): Edge[] {
    const list = this.out.get(key) ?? [];
    return relation ? list.filter((e) => e.relation === relation) : list;
  }

  incoming(key: string, relation?: string): Edge[] {
    const list = this.in.get(key) ?? [];
    return relation ? list.filter((e) => e.relation === relation) : list;
  }

  private nodesOf(keys: Iterable<string>): GraphNode[] {
    const out: GraphNode[] = [];
    for (const key of new Set(keys)) {
      const node = this.nodes.get(key);
      if (node) out.push(node);
    }
    return out;
  }

  related(key: string, name: string): GraphNode[] {
    const forward = relationByName.get(name);
    if (forward) {
      const targets = this.outgoing(key, forward.name).map((e) => e.to);
      const sources = isSymmetric(forward)
        ? this.incoming(key, forward.name).map((e) => e.from)
        : [];
      return this.nodesOf([...targets, ...sources]);
    }
    const inverse = relationByInverse.get(name);
    if (inverse) return this.nodesOf(this.incoming(key, inverse.name).map((e) => e.from));
    throw new Error(`"${name}" is not a relation in src/graph/relations.ts`);
  }

  backlinks(key: string): GraphNode[] {
    const shown = new Set(this.relationGroups(key).flatMap((g) => g.nodes.map((n) => n.key)));
    return this.nodesOf(
      this.incoming(key)
        .filter((e) => e.relation === "mentions" && !shown.has(e.from))
        .map((e) => e.from),
    ).filter((n) => !n.externalUrl);
  }

  listedIn(key: string, pick: (graph: ContentGraph, query: unknown) => GraphNode[]): GraphNode[] {
    if (!this.listedInCache) {
      const found = new Map<string, string[]>();
      const add = (member: string, hub: string) => {
        const list = found.get(member) ?? [];
        if (!list.includes(hub)) found.set(member, [...list, hub]);
      };
      for (const hub of this.nodes.values()) {
        if (!hub.hub) continue;
        for (const id of hub.hub.featured) add(id, hub.key);
        for (const section of hub.hub.sections) {
          const query = (section as { query?: unknown } | null)?.query;
          for (const node of pick(this, query)) add(node.key, hub.key);
        }
      }
      this.listedInCache = found;
    }
    return this.nodesOf(this.listedInCache.get(key) ?? []).filter((n) => n.key !== key);
  }

  series(key: string): { parent?: GraphNode; previous?: GraphNode; next?: GraphNode } {
    const run = this.ordered(key);
    if (!run) return {};
    const i = run.siblings.findIndex((n) => n.key === key);
    return { parent: run.parent, previous: run.siblings[i - 1], next: run.siblings[i + 1] };
  }

  private ordered(key: string): { parent: GraphNode; siblings: GraphNode[] } | undefined {
    const node = this.nodes.get(key);
    if (!node || node.order === undefined) return undefined;
    const parentKey = this.outgoing(key, "partOf")[0]?.to;
    const parent = parentKey ? this.nodes.get(parentKey) : undefined;
    if (!parent) return undefined;
    const siblings = this.incoming(parent.key, "partOf")
      .map((e) => this.nodes.get(e.from) as GraphNode)
      .filter(
        (n) =>
          n.order !== undefined &&
          n.status !== "pending" &&
          n.status !== "unlisted" &&
          this.outgoing(n.key, "partOf")[0]?.to === parent.key,
      )
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.key.localeCompare(b.key));
    return { parent, siblings };
  }

  seriesOf(key: string): SeriesInfo | undefined {
    const node = this.nodes.get(key);
    if (!node) return undefined;
    if (node.kind === "post" || node.kind === "event") return this.recordSeries(node);
    if (node.kind !== "essay") return undefined;
    const run = this.ordered(key);
    if (!run || run.siblings.some((n) => n.kind !== "essay")) return undefined;
    const parts = run.siblings.map((n, i) => ({ node: n, part: i + 1 }));
    const i = parts.findIndex((p) => p.node.key === key);
    if (i < 0) return undefined;
    return {
      id: run.parent.id,
      titles: run.parent.titles,
      page: run.parent,
      parts,
      part: i + 1,
      previous: parts[i - 1]?.node,
      next: parts[i + 1]?.node,
    };
  }

  private recordSeries(node: GraphNode): SeriesInfo | undefined {
    const def = node.series ? this.seriesDefs.get(node.series) : undefined;
    if (!def || node.part === undefined) return undefined;
    const page = def.page ? this.nodes.get(def.page) : undefined;
    const titles = Object.keys(def.titles).length > 0 ? def.titles : (page?.titles ?? {});
    const parts = [...this.nodes.values()]
      .filter(
        (n) =>
          n.kind === node.kind &&
          n.series === def.id &&
          n.part !== undefined &&
          (n.key === node.key || listed(n)),
      )
      .sort(
        (a, b) =>
          (a.part ?? 0) - (b.part ?? 0) ||
          (a.date ?? "").localeCompare(b.date ?? "") ||
          a.key.localeCompare(b.key),
      )
      .map((n) => ({ node: n, part: n.part ?? 0 }));
    const i = parts.findIndex((p) => p.node.key === node.key);
    return {
      id: def.id,
      titles,
      ...(page ? { page } : {}),
      parts,
      part: node.part,
      previous: parts[i - 1]?.node,
      next: parts[i + 1]?.node,
    };
  }

  relationGroups(key: string): RelationGroup[] {
    const groups: RelationGroup[] = [];
    const forward = new Map<string, string[]>();
    for (const edge of this.outgoing(key)) {
      if (edge.relation === "mentions") continue;
      forward.set(edge.relation, [...(forward.get(edge.relation) ?? []), edge.to]);
    }
    const backward = new Map<string, string[]>();
    for (const edge of this.incoming(key)) {
      if (edge.relation === "mentions") continue;
      backward.set(edge.relation, [...(backward.get(edge.relation) ?? []), edge.from]);
    }
    for (const [name, keys] of forward) {
      const relation = relationByName.get(name) as Relation;
      const extra = isSymmetric(relation) ? (backward.get(name) ?? []) : [];
      groups.push({
        name,
        relation,
        inverse: false,
        label: relation.label,
        nodes: this.nodesOf([...keys, ...extra]),
      });
    }
    for (const [name, keys] of backward) {
      const relation = relationByName.get(name) as Relation;
      if (isSymmetric(relation)) {
        if (forward.has(name)) continue;
        groups.push({
          name,
          relation,
          inverse: false,
          label: relation.label,
          nodes: this.nodesOf(keys),
        });
        continue;
      }
      groups.push({
        name: relation.inverse,
        relation,
        inverse: true,
        label: relation.inverseLabel,
        nodes: this.nodesOf(keys),
      });
    }
    return groups;
  }

  neighbours(key: string): Set<string> {
    return new Set([
      ...this.outgoing(key).map((e) => e.to),
      ...this.incoming(key).map((e) => e.from),
    ]);
  }

  seeAlso(key: string, limit = 5): GraphNode[] {
    const self = this.nodes.get(key);
    const curated = this.related(key, "seeAlso");
    const mine = this.neighbours(key);
    const skip = new Set([key, ...mine, ...curated.map((n) => n.key)]);
    const scores = new Map<string, { score: number; shared: number }>();
    for (const neighbour of mine) {
      const theirs = this.neighbours(neighbour);
      const weight = 1 / Math.log2(2 + theirs.size);
      for (const candidate of theirs) {
        if (skip.has(candidate)) continue;
        const s = scores.get(candidate) ?? { score: 0, shared: 0 };
        scores.set(candidate, { score: s.score + weight, shared: s.shared + 1 });
      }
    }
    const day = (date?: string) => (date ? Date.parse(date) / 86_400_000 : undefined);
    const distance = (node: GraphNode) => {
      const a = day(self?.date);
      const b = day(node.date);
      return a === undefined || b === undefined ? Number.POSITIVE_INFINITY : Math.abs(a - b);
    };
    const ranked = [...scores]
      .map(([k, s]) => ({ node: this.nodes.get(k) as GraphNode, ...s }))
      .filter(({ node }) => isEntity(node) && node.kind !== "disambiguation")
      .filter(
        ({ node, shared, score }) =>
          shared > 1 || score >= 1 / Math.log2(2 + largeHub) || distance(node) <= 366,
      )
      .sort(
        (a, b) =>
          b.score - a.score ||
          distance(a.node) - distance(b.node) ||
          Number(b.node.kind === self?.kind) - Number(a.node.kind === self?.kind) ||
          titleIn(a.node, "en").localeCompare(titleIn(b.node, "en"), "en") ||
          a.node.key.localeCompare(b.node.key),
      )
      .slice(0, limit)
      .map(({ node }) => node);
    return [...curated, ...ranked];
  }

  orphans(): GraphNode[] {
    return [...this.nodes.values()].filter(
      (n) =>
        isEntity(n) &&
        n.kind !== "hub" &&
        n.kind !== "disambiguation" &&
        this.incoming(n.key).length === 0,
    );
  }

  questionsOf(key: string): QuestionRef[] {
    return [...this.questions.values()].filter((q) => q.page === key);
  }

  link(id: string, locale: string): { node: GraphNode; title: string; url: string } | undefined {
    const node = this.nodes.get(id);
    if (node) return { node, title: titleIn(node, locale), url: this.url(node, locale) };
    const question = this.questions.get(id);
    const page = question ? this.nodes.get(question.page) : undefined;
    if (!question || !page) return undefined;
    return {
      node: page,
      title: titleIn(question, locale),
      url: `${this.url(page, locale)}#${question.id}`,
    };
  }

  url(node: GraphNode, locale: string): string {
    if (node.externalUrl) return node.externalUrl;
    return localizePath(pagePath(node.kind, node.id) ?? entityPath(node.id), locale);
  }
}

/**
 * Popular says a project is widely used and recommends nothing. A retired project stays unmarked
 * even while a hub still names it.
 */
export function markPopular(nodes: GraphNode[]): void {
  const featured = new Set(nodes.flatMap((n) => n.hub?.featured ?? []));
  for (const node of nodes) {
    if (node.kind === "project" && featured.has(node.key) && node.lifecycle !== "retired") {
      node.popular = true;
    }
  }
}

export function buildGraph(index: ContentIndex): ContentGraph {
  const nodes: GraphNode[] = [];
  const edges: Edge[] = [];
  const addEdges = (
    key: string,
    stored: Record<string, string[]>,
    inline: string[],
    refs: readonly string[] = [],
  ) => {
    for (const [name, ids] of Object.entries(stored)) {
      const relation = relationByName.get(name);
      if (!relation) continue;
      for (const id of ids) {
        const target = resolveId(index, id)?.entry;
        if (target && allowsTarget(relation, target.type)) {
          edges.push({
            from: key,
            to: target.id,
            relation: relation.name as RelationName,
            inline: false,
          });
        }
      }
    }
    for (const id of [...inline, ...refs]) {
      const target = resolveId(index, id)?.entry;
      if (target) edges.push({ from: key, to: target.id, relation: "mentions", inline: true });
    }
  };

  const callSeries = (entry: IndexEntry) => {
    const call = entry.kind === "call" && entry.series ? callPart(entry.titles) : undefined;
    return call ? { series: entry.series, ...call } : {};
  };
  for (const entry of index.entries.values()) {
    nodes.push({
      key: entry.id,
      id: entry.id,
      kind: entry.type,
      collection: entry.type,
      file: entry.file,
      titles: entry.titles,
      summaries: entry.summaries,
      locales: entry.locales,
      localeFiles: entry.localeFiles,
      status: entry.status,
      stub: entry.status === "stub",
      categories: entry.categories,
      chain: entry.chain,
      block: entry.block,
      date: entry.date,
      ...(entry.planned ? { planned: entry.planned } : {}),
      ...(entry.target ? { target: entry.target } : {}),
      order: entry.order,
      added: entry.added,
      subkind: entry.kind,
      tags: entry.tags,
      kinds: entry.kinds,
      ...(entry.lifecycle ? { lifecycle: entry.lifecycle } : {}),
      ...(entry.lifecycleSince ? { lifecycleSince: entry.lifecycleSince } : {}),
      ...(entry.reported ? { reported: true } : {}),
      ...(entry.recording ? { recording: entry.recording } : {}),
      ...callSeries(entry),
      embeds: [],
      ...(entry.hub ? { hub: entry.hub } : {}),
      hash: entry.hash,
    });
    addEdges(entry.id, entry.relations, entry.inline, entry.refs);
  }
  const seriesTitled = (record: { titles: Record<string, string>; series?: string }) => {
    const def = record.series ? index.series.get(record.series) : undefined;
    if (!def?.prefix) return { titles: record.titles };
    const own = Object.keys(def.titles).length > 0;
    const names = own ? def.titles : (def.page && index.entries.get(def.page)?.titles) || {};
    const titles = Object.fromEntries(
      Object.entries(record.titles).map(([locale, title]) => {
        const name = names[locale] ?? names[defaultLocale];
        return [locale, name ? `${name}${/^(?:zh|ja)/.test(locale) ? "：" : ": "}${title}` : title];
      }),
    );
    return { titles, ownTitles: record.titles };
  };
  const gone: string[] = [];
  for (const record of index.records.values()) {
    if (record.status === "gone") {
      if (record.media) gone.push(record.media);
      continue;
    }
    nodes.push({
      key: record.key,
      id: record.id,
      kind: record.kind,
      collection: record.collection,
      file: record.file,
      ...seriesTitled(record),
      summaries: record.summaries,
      locales: record.locales,
      localeFiles: record.localeFiles,
      status: record.status,
      stub: false,
      categories: [],
      date: record.date,
      subkind: record.subkind,
      tags: record.tags,
      kinds: [],
      source: record.source,
      media: record.media,
      embeds: record.embeds,
      ...(record.language ? { language: record.language } : {}),
      ...(record.series ? { series: record.series } : {}),
      ...(record.part !== undefined ? { part: record.part } : {}),
      externalUrl: record.url,
      hash: record.hash,
    });
    addEdges(record.key, record.relations, record.inline);
  }
  markPopular(nodes);
  return new ContentGraph(nodes, edges, index.series, index.questions, gone);
}

type GraphCache = WeakMap<ContentIndex, ContentGraph>;
const globalKey = Symbol.for("neoclassic.contentGraph");
const cache = (): GraphCache => {
  const g = globalThis as { [globalKey]?: GraphCache };
  g[globalKey] ??= new WeakMap();
  return g[globalKey];
};

export function graphOf(index: ContentIndex): ContentGraph {
  const memo = cache();
  let graph = memo.get(index);
  if (!graph) {
    graph = buildGraph(index);
    memo.set(index, graph);
  }
  return graph;
}

export async function getGraph(root?: string): Promise<ContentGraph> {
  return graphOf(await getIndex(root));
}
