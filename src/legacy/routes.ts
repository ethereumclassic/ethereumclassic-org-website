import { callRecordings, isCallCopy } from "../graph/calls";
import type { ContentIndex, RecordEntry } from "../graph/index-scan";
import { buildsStatus, isListedStatus } from "../graph/status";
import { defaultLocale, enabledLocales } from "../i18n/locales";
import { unlocalizePath } from "../i18n/paths";
import { entityPath, pagePath } from "../links/page-path";
import { peopleRoutes } from "../links/people";
import { isRelease } from "../links/release";
import type { RecordKind } from "../schemas/entity-types";

export const historyRoute = "/stats/history";

export const forksRoute = "/timeline?type=fork";
export const chartsRoute = "/stats/charts";

export const videosNotFoundRoute = "/videos/404";

export const pageRoutes: readonly string[] = [
  "/",
  "/404",
  "/404.html",
  "/__components",
  "/__components-essay",
  "/__components-narrow",
  "/__components-wide",
  "/about",
  "/atlas",
  "/brand",
  "/explore",
  "/explore/stubs",
  "/feeds",
  "/legal",
  "/news",
  "/news/blog",
  "/news/links",
  "/news/releases",
  "/news/videos",
  ...peopleRoutes,
  "/pqai",
  "/search",
  "/sitemap",
  "/sitemap/a-z",
  "/stats",
  "/stats/network",
  chartsRoute,
  "/stats/website",
  "/videos/404",
];

export const localePageRoutes: readonly string[] = pageRoutes.filter(
  (r) => !r.startsWith("/404") && !r.startsWith("/__components") && r !== videosNotFoundRoute,
);

export const machineRoutes: readonly string[] = [
  "/atlas.json",
  "/entities.jsonl",
  "/graph.json",
  "/llms-full.txt",
  "/llms.txt",
  "/robots.txt",
  "/rss.xml",
  ...enabledLocales.filter((l) => l.code !== defaultLocale).map((l) => `/rss-${l.code}.xml`),
  "/sitemap-pages-0.xml",
  "/sitemap-index.xml",
];

export const plannedRoutes: readonly string[] = [];

export const chromeContentRoutes: readonly string[] = [
  "/blog/2016-07-11-crypto-decentralist-manifesto",
  "/channels",
  "/clients",
  "/exchanges",
  "/explorers",
  "/mining",
  "/rpc-endpoints",
  "/wallets",
];

export const siteRoutes: readonly string[] = [...pageRoutes, ...machineRoutes, ...plannedRoutes];

const siteRouteSet = new Set(siteRoutes);

export const isExternal = (target: string): boolean => /^https?:\/\//.test(target);

export function pathOf(target: string): string {
  const cut = target.search(/[?#]/);
  const path = cut < 0 ? target : target.slice(0, cut);
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

export function entityRoute(id: string): string {
  return entityPath(id).slice(0, -1);
}

export function recordRoute(kind: RecordKind, id: string): string | undefined {
  return pagePath(kind, id)?.slice(0, -1);
}

export function contentRoutes(index: ContentIndex): Set<string> {
  const out = new Set<string>();
  for (const id of index.entries.keys()) out.add(entityRoute(id));
  for (const record of index.records.values()) {
    if (!buildsStatus(record.status)) continue;
    const route = recordRoute(record.kind, record.id);
    if (route) out.add(route);
  }
  for (const route of newsYearRoutes(index)) out.add(route);
  for (const route of newsTagRoutes(index)) out.add(route);
  return out;
}

const listedCalls = (index: ContentIndex) =>
  (index.byType.get("event") ?? []).filter((e) => e.kind === "call" && isListedStatus(e.status));

function viewRecords(
  index: ContentIndex,
): { view: "blog" | "videos" | "links" | "releases"; record: RecordEntry }[] {
  const recordings = callRecordings(listedCalls(index));
  const out: ReturnType<typeof viewRecords> = [];
  for (const record of index.records.values()) {
    if (!isListedStatus(record.status)) continue;
    if (record.kind === "post") out.push({ view: "blog", record });
    else if (record.kind === "news") {
      out.push({ view: isRelease(record.url) ? "releases" : "links", record });
    } else if (
      record.kind === "video" &&
      !isCallCopy({ ...record, about: record.relations.about ?? [] }, recordings)
    ) {
      out.push({ view: "videos", record });
    }
  }
  return out;
}

export function newsYearRoutes(index: ContentIndex): Set<string> {
  const out = new Set<string>();
  const add = (view: string | undefined, date: string) => {
    const year = date.slice(0, 4);
    if (view) out.add(`/news/${view}/${year}`);
    out.add(`/news/${year}`);
  };
  for (const call of listedCalls(index)) {
    if (call.date) add(call.recording ? "videos" : undefined, call.date);
  }
  for (const { view, record } of viewRecords(index)) if (record.date) add(view, record.date);
  return out;
}

export const tagViews = ["blog", "videos", "links"] as const;
export type TagView = (typeof tagViews)[number];

export const newsTagRoute = (view: TagView, tag: string): string => `/news/${view}/tag/${tag}`;

export const MIN_TAG_ITEMS = 3;

function tagCounts(index: ContentIndex, view: TagView): Map<string, number> {
  const counts = new Map<string, number>();
  for (const item of viewRecords(index)) {
    if (item.view !== view || item.record.language) continue;
    for (const tag of item.record.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return counts;
}

export function shownTags(index: ContentIndex, view: TagView): Set<string> {
  return new Set(
    [...tagCounts(index, view)].filter(([, n]) => n >= MIN_TAG_ITEMS).map(([tag]) => tag),
  );
}

export function newsTagRoutes(index: ContentIndex): Set<string> {
  const out = new Set<string>();
  for (const view of tagViews) {
    const tags = view === "blog" ? tagCounts(index, view).keys() : shownTags(index, view);
    for (const tag of tags) out.add(newsTagRoute(view, tag));
  }
  return out;
}
export function routeExists(
  target: string,
  routes: ReadonlySet<string>,
  publicFiles: ReadonlySet<string>,
): boolean {
  if (isExternal(target)) return true;
  const path = pathOf(target);
  let decoded = path;
  try {
    decoded = decodeURI(path);
  } catch {
    // keep the raw form
  }
  const english = (p: string) => {
    const bare = unlocalizePath(p);
    return bare !== p && (siteRouteSet.has(bare) || routes.has(bare));
  };
  return [path, decoded].some(
    (p) => siteRouteSet.has(p) || routes.has(p) || publicFiles.has(p) || english(p),
  );
}

/**
 * Netlify answers <path> with a 301 to <path>/ under this format, so links and redirects that
 * should land in one hop name the slash form. Old post URLs depend on it.
 */
export const buildFormat = "directory" as const;

const fileRoutes = new Set(["/404"]);

export function servedForm(target: string): string {
  if (isExternal(target)) return target;
  const cut = target.search(/[?#]/);
  const path = cut < 0 ? target : target.slice(0, cut);
  const rest = cut < 0 ? "" : target.slice(cut);
  const bare = path.length > 1 ? path.replace(/\/+$/, "") : path;
  if (bare === "/" || bare === "") return `/${rest}`;
  const last = bare.slice(bare.lastIndexOf("/") + 1);
  if (fileRoutes.has(bare) || last.includes(".")) return `${bare}${rest}`;
  return `${bare}/${rest}`;
}

export function isServedForm(target: string): boolean {
  return servedForm(target) === target;
}
