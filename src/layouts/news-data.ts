import type { ImageMetadata } from "astro";
import { type CallCard, callData } from "../components/news/call-data";
import type { IconImage } from "../components/ui/primitives";
import { imageOf } from "../components/wiki/entity-image";
import { type LinkItem, queryLink } from "../components/wiki/items";
import { callCopyKeys, isCallNode } from "../graph/calls";
import { type ContentGraph, type GraphNode, getGraph } from "../graph/index";
import { getIndex, titleIn } from "../graph/index-scan";
import { runQuery } from "../graph/query";
import { listed } from "../graph/select";
import { collate } from "../i18n/locales";
import { localizePath } from "../i18n/paths";
import { uiNews } from "../i18n/ui-news";
import { type RemoteImage, videoStill } from "../images/remote";
import { newsTagRoute, newsYearRoutes, shownTags, type TagView, tagViews } from "../legacy/routes";
import { hostOf } from "../links/host";
import { isRelease } from "../links/release";
import type { IconBackground } from "../schemas/fields";
import { seriesLine } from "./entity-data";

export const newsFilters = ["blog", "videos", "links", "releases"] as const;
export type NewsFilter = (typeof newsFilters)[number];
export type NewsView = NewsFilter | "news";
export const newsViews: readonly NewsView[] = ["news", ...newsFilters];

export const newsIndexYears = 2;

export type NewsKind = "post" | "opinion" | "video" | "link" | "release" | "call";

export interface NewsEntry {
  item: LinkItem;
  series?: { line: string; title: string };
  kind: NewsKind;
  aside?: string;
  asideUrl?: string;
  thumbnail?: RemoteImage;
  image?: ImageMetadata;
  tags: readonly string[];
  call?: { time?: string; join?: string; recorded: boolean };
  callCopy?: boolean;
  release?: ReleaseParts;
  newestRelease?: boolean;
}

export interface ReleaseParts {
  client: string;
  version: string;
  icon?: IconImage;
  iconBackground?: IconBackground;
}

export function releaseClient(title: string): string {
  return title.replace(/\s+v?\d[\w.+-]*(\s.*)?$/i, "").trim() || title;
}

export function releaseParts(item: Pick<LinkItem, "title" | "url">): ReleaseParts {
  const tag = item.url?.match(/github\.com\/[^/]+\/[^/]+\/releases\/tag\/([^/?#]+)/)?.[1];
  const client = releaseClient(item.title);
  return {
    client,
    version: tag
      ? decodeURIComponent(tag)
      : item.title
          .slice(client.length)
          .replace(/\s+released$/i, "")
          .trim(),
  };
}

export function newsKind(item: LinkItem): NewsKind {
  if (item.kind === "event") return "call";
  if (item.kind === "video") return "video";
  if (item.kind === "news") return isRelease(item.url) ? "release" : "link";
  return item.subkind === "opinion" ? "opinion" : "post";
}

export function newsAside(item: LinkItem, authors: readonly string[] = []): string | undefined {
  if (item.kind === "news") return hostOf(item.url) ?? item.source;
  if (item.kind === "video") return item.source;
  return authors.length > 0 ? authors.join(", ") : undefined;
}

const inView: Record<NewsView, (entry: NewsEntry) => boolean> = {
  news: (e) => e.kind !== "release" || e.newestRelease === true,
  blog: (e) => e.kind === "post" || e.kind === "opinion",
  videos: (e) => e.kind === "video" || (e.kind === "call" && e.call?.recorded === true),
  links: (e) => e.kind === "link",
  releases: (e) => e.kind === "release",
};

function seriesPart(
  graph: ContentGraph,
  node: GraphNode,
  locale: string,
): Pick<NewsEntry, "series"> {
  const series = graph.seriesOf(node.key);
  if (!series) return {};
  return {
    series: {
      line: seriesLine(titleIn(series, locale), series.part, locale),
      title: titleIn({ id: node.id, titles: node.ownTitles ?? node.titles }, locale),
    },
  };
}

const streamCache = new Map<string, Promise<NewsEntry[]>>();

async function buildStream(locale: string): Promise<NewsEntry[]> {
  const graph = await getGraph();
  const entries: NewsEntry[] = [];
  const stills: Promise<void>[] = [];
  const still = (entry: NewsEntry, video: { provider?: string; id?: string }) =>
    stills.push(
      videoStill(video).then((image) => {
        if (image) entry.thumbnail = image;
      }),
    );
  const copies = callCopyKeys(graph);
  for (const q of await runQuery({ type: "event" }, { locale })) {
    if (!isCallNode(q.node)) continue;
    const item = queryLink(q);
    const data = q.entry.data as {
      time?: string;
      join?: string;
      video?: { provider?: string; id?: string };
    };
    const entry: NewsEntry = {
      item,
      kind: newsKind(item),
      tags: q.node.tags,
      ...seriesPart(graph, q.node, locale),
      call: {
        ...(data.time ? { time: data.time } : {}),
        ...(data.join && !data.video ? { join: data.join } : {}),
        recorded: Boolean(data.video),
      },
    };
    entries.push(entry);
    if (data.video) still(entry, data.video);
  }
  for (const type of ["post", "video", "news"] as const) {
    for (const q of await runQuery({ type }, { locale })) {
      if (!listed(q.node)) continue;
      const item = queryLink(q);
      const data = q.entry.data as {
        authors?: string[];
        byline?: string;
        signed?: Record<string, string>;
        provider?: string;
        image?: ImageMetadata;
        id?: string;
        channelUrl?: string;
      };
      const authors =
        type === "post"
          ? (data.authors ?? []).flatMap((id) => {
              const node = graph.node(id);
              return node ? [data.signed?.[id] ?? titleIn(node, locale)] : [];
            })
          : [];
      if (type === "post" && authors.length === 0 && data.byline) authors.push(data.byline);
      const aside = newsAside(item, authors);
      const entry: NewsEntry = {
        item,
        kind: newsKind(item),
        tags: q.node.tags,
        ...(aside ? { aside } : {}),
        ...(type === "video" && aside && data.channelUrl ? { asideUrl: data.channelUrl } : {}),
        ...(type === "post" && data.image ? { image: data.image } : {}),
        ...seriesPart(graph, q.node, locale),
      };
      entries.push(entry);
      if (type === "video") {
        if (copies.has(q.node.key)) entry.callCopy = true;
        still(entry, data);
      }
    }
  }
  const releases = entries.filter((e) => e.kind === "release");
  if (releases.length > 0) {
    const icons = new Map<string, Pick<ReleaseParts, "icon" | "iconBackground">>();
    for (const q of await runQuery({ type: "project" }, { locale })) {
      const data = q.entry.data as { icon?: unknown; iconBackground?: IconBackground };
      const icon = imageOf(data.icon);
      if (!icon) continue;
      const found = {
        icon,
        ...(data.iconBackground && data.iconBackground !== "auto"
          ? { iconBackground: data.iconBackground }
          : {}),
      };
      icons.set(q.node.key, found);
      icons.set(q.title.toLowerCase(), found);
    }
    for (const entry of releases) {
      const parts = releaseParts(entry.item);
      const about = graph.related(entry.item.key, "about").find((n) => icons.has(n.key));
      entry.release = {
        ...parts,
        ...(icons.get(about?.key ?? parts.client.toLowerCase()) ?? {}),
      };
    }
  }
  await Promise.all(stills);
  entries.sort(
    (a, b) =>
      (b.item.date ?? "").localeCompare(a.item.date ?? "") ||
      collate(locale)(a.item.title, b.item.title) ||
      a.item.key.localeCompare(b.item.key),
  );
  const clients = new Set<string>();
  for (const entry of entries) {
    if (!entry.release || clients.has(entry.release.client)) continue;
    clients.add(entry.release.client);
    entry.newestRelease = true;
  }
  return entries;
}

function stream(locale: string): Promise<NewsEntry[]> {
  let all = streamCache.get(locale);
  if (!all) {
    all = buildStream(locale);
    streamCache.set(locale, all);
  }
  return all;
}

export async function newsStream(locale: string, view: NewsView): Promise<NewsEntry[]> {
  return (await stream(locale)).filter((e) => !e.callCopy && inView[view](e));
}

export async function videoRecords(locale: string): Promise<NewsEntry[]> {
  return (await stream(locale)).filter((e) => e.kind === "video");
}

export async function videoNeighbours(locale: string, key: string, channel?: string) {
  const stream = await videoRecords(locale);
  const at = stream.findIndex((e) => e.item.key === key);
  const near = stream
    .map((e, i) => ({ e, gap: at < 0 ? i : Math.abs(i - at) }))
    .filter(({ e, gap }) => e.item.key !== key && e.item.url && (at < 0 || gap > 1))
    .sort((a, b) => a.gap - b.gap);
  const sameChannel = near.filter(({ e }) => channel && e.aside === channel);
  return {
    previous: at < 0 ? undefined : stream[at + 1],
    next: at < 0 ? undefined : stream[at - 1],
    more: [...new Set([...sameChannel, ...near])].slice(0, 6).map(({ e }) => e),
  };
}

/**
 * `now` is UTC "YYYY-MM-DD HH:MM". A call with no time counts as ahead for its whole day, as in
 * pickCall.
 */
export function callAhead(
  entry: Pick<NewsEntry, "call" | "item">,
  now: string = callClock(),
): boolean {
  if (!entry.call || entry.call.recorded || !entry.item.date) return false;
  return `${entry.item.date} ${entry.call.time ?? "23:59"}` >= now;
}

export const yearOf = (entry: NewsEntry): string => entry.item.date?.slice(0, 4) ?? "";

export function newsYears(entries: readonly NewsEntry[]): string[] {
  return [...new Set(entries.map(yearOf).filter(Boolean))].sort((a, b) => b.localeCompare(a));
}

export function newsHref(view: NewsView, locale: string, year?: string): string {
  const base = view === "news" ? "/news/" : `/news/${view}/`;
  return localizePath(year ? `${base}${year}/` : base, locale);
}

export function tagLabel(tag: string, locale: string): string {
  return uiNews(locale).post.tagNames[tag] ?? tag.replace(/-/g, " ");
}

export function newsTagHref(view: TagView, tag: string, locale: string): string {
  return localizePath(`${newsTagRoute(view, tag)}/`, locale);
}

export const tagViewOf = (view: NewsView): TagView | undefined => tagViews.find((v) => v === view);

export interface NewsTag {
  tag: string;
  label: string;
  count: number;
}

export async function newsTags(view: TagView, locale: string, every = false): Promise<NewsTag[]> {
  const counts = new Map<string, number>();
  for (const entry of await newsStream(locale, view)) {
    for (const tag of entry.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  const shown = shownTags(await getIndex(), view);
  return [...counts]
    .filter(([tag]) => every || shown.has(tag))
    .map(([tag, count]) => ({ tag, label: tagLabel(tag, locale), count }))
    .sort((a, b) => collate(locale)(a.label, b.label) || a.tag.localeCompare(b.tag));
}

export async function newsTagStream(
  view: TagView,
  locale: string,
  tag: string,
): Promise<NewsEntry[]> {
  return (await newsStream(locale, view)).filter((e) => e.tags.includes(tag));
}

export async function newsTagPages(locale: string): Promise<{ view: TagView; tag: string }[]> {
  const pages = await Promise.all(
    tagViews.map(async (view) =>
      (await newsTags(view, locale, view === "blog")).map(({ tag }) => ({ view, tag })),
    ),
  );
  return pages.flat();
}

/**
 * Years are the same in every locale because the language menu and the sitemap expect it, so some
 * year pages are empty.
 */
export async function newsYearPages(
  views: readonly NewsView[] = newsViews,
): Promise<{ view: NewsView; year: string }[]> {
  const routes = [...newsYearRoutes(await getIndex())];
  return views.flatMap((view) => {
    const base = view === "news" ? "/news/" : `/news/${view}/`;
    return routes
      .filter((route) => route.startsWith(base) && /^\d{4}$/.test(route.slice(base.length)))
      .map((route) => ({ view, year: route.slice(base.length) }))
      .sort((a, b) => b.year.localeCompare(a.year));
  });
}

export function callClock(date: Date = new Date()): string {
  return date.toISOString().slice(0, 16).replace("T", " ");
}

export async function nextCall(
  locale: string,
  now: string = callClock(),
): Promise<CallCard | undefined> {
  const call = await callData(locale, now);
  return call?.when === "next" ? call : undefined;
}

export const activityCount = 8;

export type ActivityKind = NewsKind | "event" | "fork";

export type ActivityEntry = Omit<NewsEntry, "kind"> & { kind: ActivityKind };

export async function latestActivity(
  locale: string,
  n: number = activityCount,
  today: string = callClock().slice(0, 10),
): Promise<ActivityEntry[]> {
  const entries: ActivityEntry[] = [...(await newsStream(locale, "news"))];
  for (const type of ["event", "fork"] as const) {
    for (const q of await runQuery({ type }, { locale })) {
      if (!listed(q.node) || q.node.subkind === "call") continue;
      entries.push({ item: queryLink(q), kind: type, tags: q.node.tags });
    }
  }
  return entries
    .filter((e) => e.item.date !== undefined && e.item.date <= today)
    .sort(
      (a, b) =>
        (b.item.date ?? "").localeCompare(a.item.date ?? "") ||
        collate(locale)(a.item.title, b.item.title) ||
        a.item.key.localeCompare(b.item.key),
    )
    .slice(0, n);
}
