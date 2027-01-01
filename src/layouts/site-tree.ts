import { type ContentGraph, type GraphNode, graphOf } from "../graph/index";
import { type ContentIndex, getIndex, titleIn } from "../graph/index-scan";
import { listed, parseQuery, retired, select } from "../graph/select";
import { buildsStatus, isListedStatus } from "../graph/status";
import { brandUi } from "../i18n/brand";
import { collate, defaultLocale } from "../i18n/locales";
import { localizePath } from "../i18n/paths";
import { pqaiUi } from "../i18n/pqai";
import { ui } from "../i18n/ui";
import { uiNews } from "../i18n/ui-news";
import { uiPages } from "../i18n/ui-pages";
import { uiWiki } from "../i18n/ui-wiki";
import {
  chartsRoute,
  contentRoutes,
  entityRoute,
  localePageRoutes,
  newsTagRoutes,
  newsYearRoutes,
  pageRoutes,
  recordRoute,
  servedForm,
  shownTags,
  tagViews,
} from "../legacy/routes";
import { peopleFilters, peopleRoute, peopleViewRoute } from "../links/people";
import { type EntityType, entityTypes, sectionIndexes } from "../schemas/entity-types";

export type TreeKind = "page" | "group" | "year" | "tag" | "post" | "video" | EntityType;

export interface TreeNode {
  key: string;
  route?: string;
  href?: string;
  link?: string;
  title: string;
  kind: TreeKind;
  listed: boolean;
  part?: true;
  children: TreeNode[];
}

export const sitemapRoute = "/sitemap";

export const sitemapAzRoute = `${sitemapRoute}/a-z`;

const yearViews = ["blog", "videos", "links", "releases"] as const;

const sitePages = ["/about", "/brand", "/stats", "/legal", "/feeds", "/search", "/pqai"] as const;

export const siteHubs: readonly string[] = ["retired"];

export const typeHomes: Partial<Record<EntityType, string>> = {
  person: "community",
  org: "community",
  concept: "knowledge",
};

const typeHubs: Partial<Record<EntityType, string>> = { event: "timeline" };

const retiredUnder = { hub: "networks", section: "retired-testnets" } as const;

const lastSegment = (route: string): string => route.slice(route.lastIndexOf("/") + 1);

function pageTitles(locale: string): Record<string, string> {
  const t = ui(locale);
  const news = uiNews(locale);
  const pages = uiPages(locale);
  const wiki = uiWiki(locale);
  return {
    "/": t.siteName,
    "/404": pages.notFound.title,
    "/404.html": pages.notFound.title,
    "/videos/404": pages.notFound.videos.title,
    "/about": pages.about.title,
    "/atlas": t.footer.atlas,
    "/brand": brandUi(locale).title,
    "/explore": t.nav.explore,
    "/explore/stubs": wiki.stubs.title,
    "/feeds": news.feeds.title,
    "/legal": t.footer.legal,
    "/pqai": pqaiUi(locale).title,
    "/news": t.nav.news,
    "/news/blog": news.views.blog,
    "/news/links": news.views.links,
    "/news/releases": news.views.releases,
    "/news/videos": news.views.videos,
    [peopleRoute]: t.types.person[1],
    [peopleViewRoute("roles")]: wiki.roles.title,
    [peopleViewRoute("contributors")]: pages.contributors.title,
    [peopleViewRoute("authors")]: wiki.people.authors,
    [peopleViewRoute("organizations")]: t.types.org[1],
    "/search": t.search.title,
    [sitemapRoute]: t.footer.sitemap,
    [sitemapAzRoute]: wiki.all.title,
    "/stats": pages.stats.title,
    "/stats/network": pages.stats.networkTitle,
    "/stats/website": pages.stats.websiteTitle,
    [chartsRoute]: pages.stats.history.page,
  };
}

export function buildSiteTree(index: ContentIndex, locale: string): TreeNode {
  const graph = graphOf(index);
  const t = ui(locale);
  const news = uiNews(locale);
  const titles = pageTitles(locale);
  const byTitle = collate(locale);
  const content = contentRoutes(index);
  const localized = new Set(localePageRoutes);
  const known = new Set<string>(pageRoutes);
  const placed = new Set<string>();

  const group = (
    name: string,
    title: string,
    children: TreeNode[] = [],
    link?: string,
  ): TreeNode => ({
    key: `group:${name}`,
    ...(link ? { link } : {}),
    title,
    kind: "group",
    listed: true,
    children,
  });
  const page = (route: string, children: TreeNode[] = []): TreeNode => {
    placed.add(route);
    const everyLocale = localized.has(route);
    return {
      key: route,
      route,
      href: everyLocale ? localizePath(servedForm(route), locale) : servedForm(route),
      title: titles[route] ?? lastSegment(route),
      kind: "page",
      listed: everyLocale,
      children,
    };
  };
  const contentPage = (
    kind: TreeKind,
    route: string,
    title: string,
    isListed = true,
    children: TreeNode[] = [],
  ): TreeNode => ({
    key: route,
    route,
    href: localizePath(servedForm(route), locale),
    title,
    kind,
    listed: isListed,
    children,
  });

  const entities = [...index.entries.keys()]
    .map((id) => graph.node(id))
    .filter((n): n is GraphNode => n !== undefined);
  const isEntity = (key: string) => index.entries.has(key);
  const title = (n: GraphNode) => titleIn(n, locale);
  const inOrder = (a: GraphNode, b: GraphNode) =>
    (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER) ||
    byTitle(title(a), title(b)) ||
    a.key.localeCompare(b.key);
  const stored = (n: GraphNode): string | undefined => {
    const to = graph.outgoing(n.key, "partOf")[0]?.to;
    return to && isEntity(to) ? to : undefined;
  };

  const hubs = entities.filter((n) => n.kind === "hub");
  const hubRank = new Map<string, number>();
  const ofSite = (n: GraphNode) => n.kind === "hub" && siteHubs.includes(n.id);
  const rankHubs = (parent: string | undefined) => {
    const level = hubs.filter((h) => stored(h) === parent).sort(inOrder);
    for (const hub of [...level.filter((h) => !ofSite(h)), ...level.filter(ofSite)]) {
      if (hubRank.has(hub.key)) continue;
      hubRank.set(hub.key, hubRank.size);
      rankHubs(hub.key);
    }
  };
  rankHubs(undefined);
  for (const hub of hubs.filter((h) => !hubRank.has(h.key)).sort(inOrder)) {
    hubRank.set(hub.key, hubRank.size);
  }

  const pick = (g: ContentGraph, input: unknown): GraphNode[] => {
    const { query } = parseQuery(input);
    return query ? select(g, query, defaultLocale) : [];
  };
  const listingHub = (n: GraphNode): string | undefined =>
    graph
      .listedIn(n.key, pick)
      .filter((h) => h.kind === "hub" && h.key !== n.key)
      .sort((a, b) => (hubRank.get(a.key) ?? 0) - (hubRank.get(b.key) ?? 0))[0]?.key;

  const fallbackHub = (n: GraphNode): string | undefined =>
    n.kind === "hub"
      ? undefined
      : (listingHub(n) ?? graph.node(typeHubs[n.kind as EntityType] ?? "")?.key);

  const parent = new Map<string, string | undefined>();
  for (const n of entities) parent.set(n.key, stored(n) ?? fallbackHub(n));
  for (const n of entities) {
    const seen = new Set<string>([n.key]);
    let up = parent.get(n.key);
    while (up !== undefined && !seen.has(up)) {
      seen.add(up);
      up = parent.get(up);
    }
    if (up !== undefined) parent.set(n.key, fallbackHub(n));
  }

  const childrenOf = new Map<string | undefined, GraphNode[]>();
  for (const n of entities) {
    const up = parent.get(n.key);
    childrenOf.set(up, [...(childrenOf.get(up) ?? []), n]);
  }
  const isPart = (n: GraphNode) => {
    const up = n.kind === "essay" ? stored(n) : undefined;
    return up !== undefined && graph.node(up)?.kind === "hub";
  };
  const under = (n: GraphNode): TreeNode[] => {
    const members = (childrenOf.get(n.key) ?? []).sort(inOrder);
    if (n.key !== retiredUnder.hub) return members.map(entityNode);
    const { section } = retiredUnder;
    const ended = members.filter(retired);
    return [
      ...members.filter((m) => !retired(m)).map(entityNode),
      ...(ended.length > 0
        ? [
            group(
              section,
              uiWiki(locale).retiredTestnets,
              ended.map(entityNode),
              `${localizePath(servedForm(entityRoute(n.id)), locale)}#${section}`,
            ),
          ]
        : []),
    ];
  };
  const entityNode = (n: GraphNode): TreeNode => ({
    ...contentPage(n.kind as EntityType, entityRoute(n.id), title(n), listed(n), under(n)),
    ...(isPart(n) ? { part: true as const } : {}),
  });

  const loose = childrenOf.get(undefined) ?? [];
  const isSectionIndex = (n: GraphNode) =>
    sectionIndexes[n.id] === n.kind && known.has(`/news/${n.id}`);
  const sections = loose
    .filter((n) => n.kind === "hub" && !isSectionIndex(n) && !ofSite(n))
    .sort(inOrder)
    .map(entityNode);
  const siteSections = siteHubs.flatMap((id) => loose.filter((n) => ofSite(n) && n.id === id));
  const section = (id: string | undefined) =>
    id ? sections.find((node) => node.route === entityRoute(id)) : undefined;
  const typeNames = t.types as Record<EntityType, [string, string]>;
  const typeGroups: TreeNode[] = [];
  for (const type of entityTypes) {
    const members = loose.filter((n) => n.kind === type).sort(inOrder);
    if (type === "hub") continue;
    if (type === "person") {
      const people = page(peopleRoute, [
        ...peopleFilters.map((view) => page(peopleViewRoute(view))),
        ...members.map(entityNode),
      ]);
      (section(typeHomes[type])?.children ?? typeGroups).push(people);
      continue;
    }
    if (members.length === 0) continue;
    const list = group(
      type,
      typeNames[type][1],
      members.map(entityNode),
      `${localizePath(servedForm(sitemapAzRoute), locale)}#${type}`,
    );
    (section(typeHomes[type])?.children ?? typeGroups).push(list);
  }

  const yearRoutes = newsYearRoutes(index);
  const records = [...index.records.values()].filter(
    (r) => (r.kind === "post" || r.kind === "video") && buildsStatus(r.status),
  );
  const recordNodes = (kind: "post" | "video", year: string | undefined): TreeNode[] =>
    records
      .filter((r) => r.kind === kind && r.date?.slice(0, 4) === year)
      .sort(
        (a, b) =>
          (b.date ?? "").localeCompare(a.date ?? "") ||
          byTitle(titleIn(a, locale), titleIn(b, locale)) ||
          a.key.localeCompare(b.key),
      )
      .map((r) =>
        contentPage(
          kind,
          recordRoute(r.kind, r.id) as string,
          titleIn(r, locale),
          isListedStatus(r.status),
        ),
      );
  const yearNodes = (view: (typeof yearViews)[number] | undefined): TreeNode[] => {
    const prefix = view ? `/news/${view}/` : "/news/";
    const kind = view === "blog" ? "post" : view === "videos" ? "video" : undefined;
    const years = new Set<string>();
    for (const route of yearRoutes) {
      if (route.startsWith(prefix) && /^\d{4}$/.test(route.slice(prefix.length))) {
        years.add(route.slice(prefix.length));
      }
    }
    for (const r of records) if (kind && r.kind === kind && r.date) years.add(r.date.slice(0, 4));
    return [...years]
      .sort()
      .reverse()
      .map((year) => {
        const route = `${prefix}${year}`;
        const children = kind ? recordNodes(kind, year) : [];
        return yearRoutes.has(route)
          ? contentPage("year", route, year, true, children)
          : group(`${view}-${year}`, year, children);
      });
  };
  const tagNames = news.post.tagNames as Record<string, string>;
  const tagRoutes = [...newsTagRoutes(index)];
  const tagNodes = (view: (typeof yearViews)[number]): TreeNode[] => {
    const tagView = tagViews.find((v) => v === view);
    if (!tagView) return [];
    const shown = shownTags(index, tagView);
    return tagRoutes
      .filter((route) => route.startsWith(`/news/${view}/tag/`))
      .map((route) => {
        const tag = lastSegment(route);
        return contentPage("tag", route, tagNames[tag] ?? tag.replace(/-/g, " "), shown.has(tag));
      })
      .sort((a, b) => byTitle(a.title, b.title) || a.key.localeCompare(b.key));
  };
  const viewNode = (view: (typeof yearViews)[number]): TreeNode => {
    const kind = view === "blog" ? "post" : view === "videos" ? "video" : undefined;
    const tags = tagNodes(view);
    return page(`/news/${view}`, [
      ...loose
        .filter((n) => isSectionIndex(n) && n.id === view)
        .sort(inOrder)
        .map(entityNode),
      ...yearNodes(view),
      ...(kind ? recordNodes(kind, undefined) : []),
      ...(tags.length > 0
        ? [group(view === "blog" ? "tags" : `${view}-tags`, news.post.tags, tags)]
        : []),
    ]);
  };

  const explore = page("/explore", [...sections, ...typeGroups]);
  const newsNode = page("/news", [...yearViews.map(viewNode), ...yearNodes(undefined)]);
  const site = group("site", t.footer.groups.site, [
    ...sitePages.map((route) =>
      page(
        route,
        route === "/stats"
          ? [page("/stats/network"), page(chartsRoute), page("/stats/website")]
          : [],
      ),
    ),
    page(sitemapRoute, [page(sitemapAzRoute)]),
    page("/explore/stubs"),
    page("/atlas"),
    ...siteSections.map(entityNode),
  ]);
  const root = page("/", [explore, newsNode, site]);
  for (const route of known) if (!placed.has(route)) site.children.push(page(route));

  const inTree = new Set<string>();
  const walk = (node: TreeNode) => {
    if (node.route) inTree.add(node.route);
    node.children.forEach(walk);
  };
  walk(root);
  const missing = [...content].filter((route) => !inTree.has(route));
  if (missing.length > 0) {
    throw new Error(`site tree: no place for ${missing.slice(0, 5).join(", ")}`);
  }
  return root;
}

const trees = new WeakMap<ContentIndex, Map<string, TreeNode>>();

export async function siteTree(locale: string = defaultLocale): Promise<TreeNode> {
  const index = await getIndex();
  let byLocale = trees.get(index);
  if (!byLocale) {
    byLocale = new Map();
    trees.set(index, byLocale);
  }
  let tree = byLocale.get(locale);
  if (!tree) {
    tree = buildSiteTree(index, locale);
    byLocale.set(locale, tree);
  }
  return tree;
}

export function treeNodes(root: TreeNode): TreeNode[] {
  return [root, ...root.children.flatMap(treeNodes)];
}

export function listedTree(node: TreeNode): TreeNode | undefined {
  if (!node.listed) return undefined;
  const children = node.children
    .map(listedTree)
    .filter((child): child is TreeNode => child !== undefined);
  if (!node.route && children.length === 0) return undefined;
  return { ...node, children };
}
