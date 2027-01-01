import type { ProjectNoticeProps, ProjectReportProps } from "../components/banners/Notices";
import type { PoolPages } from "../components/data/PoolShares";
import {
  isListed,
  poolSharesPlace,
  providerFor,
  type RpcProviderRef,
  rpcProviderRefs,
  rpcStatusPlace,
} from "../components/data/rpc-providers";
import { imageOf } from "../components/wiki/entity-image";
import {
  type LinkItem,
  linkItems,
  nodeLink,
  type RelationGroupProps,
  type SourceProps,
} from "../components/wiki/items";
import { contentRoot } from "../content-root";
import { type GraphNode, getGraph } from "../graph/index";
import { titleIn } from "../graph/index-scan";
import { hubListings, type LocalGraphData, localGraph } from "../graph/local";
import {
  backlinks,
  listedIn,
  type QueryItem,
  relationGroups,
  resolveNodes,
  seeAlso,
} from "../graph/query";
import { builds, listed, retired as retiredNode } from "../graph/select";
import { fill } from "../i18n/format";
import { relationLabel, ui } from "../i18n/ui";
import { uiWiki } from "../i18n/ui-wiki";
import { snapshotOf } from "../links/archive";
import { buildSnapshot } from "../live/snapshot";
import type { PoolStatus, RpcStatus } from "../live/types";
import { isEntityType, lifecycleTypes } from "../schemas/entity-types";
import type { IconBackground } from "../schemas/fields";

export async function entityItems(locale: string): Promise<QueryItem[]> {
  const graph = await getGraph();
  const nodes = [...graph.nodes.values()]
    .filter((n) => isEntityType(n.kind))
    .sort((a, b) => a.id.localeCompare(b.id));
  return resolveNodes(graph, nodes, locale);
}

async function recordItems(kind: "post" | "video", locale: string): Promise<QueryItem[]> {
  const graph = await getGraph();
  const nodes = [...graph.nodes.values()]
    .filter((n) => n.kind === kind && builds(n))
    .sort((a, b) => a.id.localeCompare(b.id));
  return resolveNodes(graph, nodes, locale);
}

export const postItems = (locale: string) => recordItems("post", locale);

export const videoItems = (locale: string) => recordItems("video", locale);

export async function linkFor(key: string, locale: string): Promise<LinkItem | undefined> {
  const graph = await getGraph();
  const node = graph.node(key);
  return node ? nodeLink(graph, node, locale) : undefined;
}

export async function linksFor(keys: readonly string[], locale: string): Promise<LinkItem[]> {
  const out: LinkItem[] = [];
  for (const key of keys) {
    const link = await linkFor(key, locale);
    if (link) out.push(link);
  }
  return out;
}

export async function authorLinks(
  post: { authors: readonly string[]; signed?: Record<string, string> },
  locale: string,
): Promise<LinkItem[]> {
  const out: LinkItem[] = [];
  for (const id of post.authors) {
    const link = await linkFor(id, locale);
    if (link) out.push({ ...link, title: post.signed?.[id] ?? link.title });
  }
  return out;
}

export async function relationProps(key: string, locale: string): Promise<RelationGroupProps[]> {
  const groups = await relationGroups(key, { locale });
  const t = ui(locale);
  return groups
    .map((g) => ({
      name: g.name,
      label: relationLabel(t, g.label),
      inverse: g.inverse,
      items: linkItems(g.items),
    }))
    .filter((g) => g.items.length > 0);
}

export async function backlinkProps(key: string, locale: string): Promise<LinkItem[]> {
  return linkItems(await backlinks(key, { locale }));
}

export async function seeAlsoProps(key: string, locale: string): Promise<LinkItem[]> {
  return linkItems(await seeAlso(key, { locale }));
}

export function sourceProps(sources: unknown): SourceProps[] {
  if (!Array.isArray(sources)) return [];
  return sources.map((s) =>
    typeof s === "string" ? { url: s } : (s as { url: string; title?: string; date?: string }),
  );
}

export async function refsIn(
  data: Record<string, unknown>,
  locale: string,
): Promise<Record<string, LinkItem>> {
  const graph = await getGraph();
  const found = new Map<string, GraphNode>();
  const walk = (value: unknown): void => {
    if (typeof value === "string") {
      const node = graph.node(value);
      if (node && isEntityType(node.kind)) found.set(value, node);
    } else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === "object" && !("src" in value))
      Object.values(value).forEach(walk);
  };
  walk(data);
  return Object.fromEntries([...found].map(([id, node]) => [id, nodeLink(graph, node, locale)]));
}

export async function listedInProps(key: string, locale: string): Promise<LinkItem[]> {
  return linkItems(await listedIn(key, { locale }));
}

export async function seriesProps(
  key: string,
  locale: string,
): Promise<{ parent?: LinkItem; previous?: LinkItem; next?: LinkItem }> {
  const graph = await getGraph();
  const { parent, previous, next } = graph.series(key);
  const link = (node?: GraphNode) => (node ? nodeLink(graph, node, locale) : undefined);
  return { parent: link(parent), previous: link(previous), next: link(next) };
}

export interface SeriesProps {
  id: string;
  title: string;
  href: string;
  part: number;
  previous?: SeriesPart;
  next?: SeriesPart;
  parts: SeriesPart[];
}

export type SeriesPart = LinkItem & { part: number };

export const seriesLine = (name: string, part: number, locale: string): string =>
  part === 0 ? fill(ui(locale).entity.seriesIntro, { series: name }) : `${name} #${part}`;

export const partTile = (series: SeriesProps, item: SeriesPart, locale: string) => ({
  title: item.title,
  href: item.url,
  series: seriesLine(series.title, item.part, locale),
});

export async function seriesInfoProps(
  key: string,
  locale: string,
): Promise<SeriesProps | undefined> {
  const graph = await getGraph();
  const info = graph.seriesOf(key);
  if (!info) return undefined;
  const parts = info.parts.map((p) => ({
    ...nodeLink(graph, p.node, locale),
    title: titleIn({ id: p.node.id, titles: p.node.ownTitles ?? p.node.titles }, locale),
    part: p.part,
  }));
  const at = info.parts.findIndex((p) => p.node.key === key);
  const previous = parts[at - 1];
  const next = parts[at + 1];
  const home = info.page ?? info.parts[0]?.node;
  return {
    id: info.id,
    title: titleIn({ id: info.id, titles: info.titles }, locale),
    href: home ? graph.url(home, locale) : "",
    part: info.part,
    ...(previous ? { previous } : {}),
    ...(next ? { next } : {}),
    parts,
  };
}

export async function embeddedInProps(key: string, locale: string): Promise<LinkItem[]> {
  const graph = await getGraph();
  return graph
    .embeddedIn(key)
    .filter(listed)
    .map((node) => nodeLink(graph, node, locale));
}

let sequenceCache: { graph: unknown; nodes: GraphNode[] } | undefined;

async function postSequence(): Promise<GraphNode[]> {
  const graph = await getGraph();
  if (sequenceCache?.graph === graph) return sequenceCache.nodes;
  const nodes = [...graph.nodes.values()]
    .filter((n) => n.kind === "post" && listed(n))
    .sort((a, b) => (a.date ?? "").localeCompare(b.date ?? "") || a.id.localeCompare(b.id));
  sequenceCache = { graph, nodes };
  return nodes;
}

export async function prevNext(
  slug: string,
  locale: string,
): Promise<{ previous?: LinkItem; next?: LinkItem }> {
  const sequence = await postSequence();
  const i = sequence.findIndex((n) => n.id === slug);
  if (i < 0) return {};
  const at = async (j: number) => {
    const node = sequence[j];
    return node ? linkFor(node.key, locale) : undefined;
  };
  return { previous: await at(i - 1), next: await at(i + 1) };
}

export async function relatedPosts(slug: string, locale: string, count = 5): Promise<LinkItem[]> {
  const sequence = await postSequence();
  const self = sequence.find((n) => n.id === slug);
  const own = new Set((self?.tags ?? []).filter((tag) => tag !== "opinion"));
  const shared = (n: GraphNode) => n.tags.filter((tag) => own.has(tag)).length;
  const picked = sequence
    .filter((n) => n.id !== slug)
    .map((n) => ({ n, score: shared(n) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || (b.n.date ?? "").localeCompare(a.n.date ?? ""))
    .slice(0, count)
    .sort((a, b) => (b.n.date ?? "").localeCompare(a.n.date ?? ""));
  const items = await Promise.all(picked.map(({ n }) => linkFor(n.key, locale)));
  return items.filter((item): item is LinkItem => item !== undefined);
}

const localCache = new WeakMap<object, Map<string, LocalGraphData | null>>();
const localCacheSize = 256;

/**
 * Only the latest few hundred graphs are memoised, since a full memo held every graph of every
 * locale in every render worker.
 */
export async function localGraphProps(
  key: string,
  locale: string,
): Promise<LocalGraphData | undefined> {
  const graph = await getGraph();
  let memo = localCache.get(graph);
  if (!memo) {
    memo = new Map();
    localCache.set(graph, memo);
  }
  const id = `${locale}\u0000${key}`;
  if (!memo.has(id)) {
    if (memo.size >= localCacheSize) memo.delete(memo.keys().next().value as string);
    const data = localGraph(graph, key, { locale, listings: hubListings(graph, locale) });
    const t = ui(locale);
    memo.set(
      id,
      data
        ? { ...data, nodes: data.nodes.map((n) => ({ ...n, via: relationLabel(t, n.via) })) }
        : null,
    );
  }
  return memo.get(id) ?? undefined;
}

export interface EntityNoticeProps extends ProjectNoticeProps {
  retired?: { since?: string; archived?: string };
  strings: ProjectNoticeProps["strings"] & {
    notice: string;
    noticeUndated: string;
    archived: string;
  };
}

export async function entityNoticeProps(
  key: string,
  data: Record<string, unknown>,
  locale: string,
): Promise<EntityNoticeProps | undefined> {
  const graph = await getGraph();
  const node = graph.node(key);
  if (!node || !(lifecycleTypes as readonly string[]).includes(node.kind)) return undefined;
  const raw = Array.isArray(data.reports) ? (data.reports as ProjectReportProps[]) : [];
  const reports = raw.map((r) => {
    const person = graph.node(r.by);
    const byUrl =
      person?.kind === "person"
        ? graph.url(person, locale)
        : /^[A-Za-z0-9-]+$/.test(r.by)
          ? `https://github.com/${r.by}`
          : undefined;
    return {
      ...r,
      by: person ? titleIn(person, locale) : r.by,
      date: String(r.date).slice(0, 10),
      ...(byUrl ? { byUrl } : {}),
    };
  });
  let retired: EntityNoticeProps["retired"];
  if (retiredNode(node)) {
    const links = Array.isArray(data.links) ? (data.links as { kind: string; url: string }[]) : [];
    const home = links.find((l) => l.kind === "homepage") ?? links.find((l) => l.kind === "app");
    const archived = home ? await snapshotOf(contentRoot(), home.url) : undefined;
    retired = {
      ...(node.lifecycleSince ? { since: node.lifecycleSince } : {}),
      ...(archived ? { archived } : {}),
    };
  }
  if (!retired && !reports.length) return undefined;
  const t = ui(locale).retired;
  const thing = thingOf(node.kind, locale);
  return {
    ...(retired ? { retired } : {}),
    reports,
    strings: {
      notice: fill(t.notice, { thing }),
      noticeUndated: fill(t.noticeUndated, { thing }),
      archived: t.archived,
      reportsTitle: t.reportsTitle,
      reportBy: t.reportBy,
      outcomes: t.outcomes,
    },
  };
}

function thingOf(kind: string, locale: string): string {
  const types = ui(locale).types as Record<string, [string, string]>;
  const name = types[kind]?.[0] ?? kind;
  return locale === "en" ? name.toLowerCase() : name;
}

export interface LifecycleBanner {
  status: string;
  lead: string;
  chip: string;
  text: string;
  archived?: string;
}

export function lifecycleBanner(
  type: string,
  data: Record<string, unknown>,
  notices: EntityNoticeProps | undefined,
  locale: string,
): LifecycleBanner | undefined {
  const lifecycle = data.lifecycle as
    | { status?: string; since?: string; note?: string }
    | undefined;
  if (lifecycle?.status !== "retired") return undefined;
  const t = ui(locale);
  const base = notices?.retired
    ? notices.retired.since
      ? fill(notices.strings.notice, { date: notices.retired.since })
      : notices.strings.noticeUndated
    : fill(uiWiki(locale).retired, { thing: thingOf(type, locale) });
  const lead = t.chrome.lead.retired;
  const text = lifecycle.note ? `${base} ${lifecycle.note}` : base;
  const archived = notices?.retired?.archived;
  return {
    status: lifecycle.status,
    lead,
    chip: lead.replace(/\.$/, ""),
    text,
    ...(archived ? { archived } : {}),
  };
}

export interface RpcStatusProps {
  snapshot: RpcStatus;
  providers: RpcProviderRef[];
  own?: string;
}

export async function rpcStatusFor(
  type: string,
  data: Record<string, unknown>,
  url: string,
  locale: string,
): Promise<RpcStatusProps | undefined> {
  const place = rpcStatusPlace(type, data);
  const snapshot = place ? (await buildSnapshot()).rpcs : undefined;
  if (!snapshot) return undefined;
  const providers = rpcProviderRefs(
    (await entityItems(locale))
      .filter((i) => i.node.kind === "project")
      .map((i) => ({ title: i.title, url: i.url, data: i.entry.data as Record<string, unknown> })),
  );
  const own = place === "project" ? url : undefined;
  const listsOwn =
    !own ||
    Object.values(snapshot.networks).some((n) =>
      n.endpoints.some((e) => isListed(e, providers) && providerFor(e.url, providers)?.url === own),
    );
  return listsOwn ? { snapshot, providers, ...(own ? { own } : {}) } : undefined;
}

export async function poolPages(locale: string): Promise<PoolPages> {
  return Object.fromEntries(
    (await entityItems(locale))
      .filter((i) => {
        const categories = (i.entry.data as { categories?: unknown }).categories;
        return (
          i.node.kind === "project" && Array.isArray(categories) && categories.includes("pool")
        );
      })
      .map((i) => {
        const data = i.entry.data as { icon?: unknown; iconBackground?: IconBackground };
        const icon = imageOf(data.icon);
        return [
          i.node.id,
          {
            title: i.title,
            href: i.url,
            ...(icon ? { icon } : {}),
            ...(icon && data.iconBackground && data.iconBackground !== "auto"
              ? { iconBackground: data.iconBackground }
              : {}),
          },
        ];
      }),
  );
}

export async function poolSharesFor(
  type: string,
  data: Record<string, unknown>,
  locale: string,
): Promise<{ snapshot: PoolStatus; pages: PoolPages } | undefined> {
  if (!poolSharesPlace(type, data)) return undefined;
  const snapshot = (await buildSnapshot()).pools;
  return snapshot ? { snapshot, pages: await poolPages(locale) } : undefined;
}

export function withoutRanked<T extends { sections: { items: LinkItem[] }[] }>(
  hub: T,
  shares: { snapshot: PoolStatus } | undefined,
): T {
  if (!shares) return hub;
  const ranked = new Set(shares.snapshot.pools.map((p) => p.id));
  return {
    ...hub,
    sections: hub.sections.map((s) => ({ ...s, items: s.items.filter((i) => !ranked.has(i.key)) })),
  };
}
