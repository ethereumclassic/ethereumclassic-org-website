import { breadcrumbList, type JsonLd, organizationId, website, websiteId } from "../graph/jsonld";
import { unlocalizePath } from "../i18n/paths";
import type { Crumb } from "./tree-nav";

export const twitterSite = "@eth_classic";

export const iconPaths = {
  svg: "/favicon.svg",
  ico: "/favicon.ico",
  appleTouch: "/apple-touch-icon.png",
  small: "/icon-192.png",
  large: "/icon-512.png",
  manifest: "/site.webmanifest",
} as const;

export const absoluteIcon = (path: string, site: string): string => new URL(path, site).href;

/**
 * The origin of a share card's images and og:url. A site on a netlify.app address names its own,
 * since the real domain still serves another version of the page. URL is Netlify's.
 */
export function shareOrigin(site: string, env = process.env): string {
  const own = env.URL;
  return own && URL.canParse(own) && new URL(own).hostname.endsWith(".netlify.app") ? own : site;
}

/** Must match --ink in tokens.css for each theme. */
export const themeColors = { light: "#f7f9f8", dark: "#0d1210" } as const;

const ogLocales: Record<string, string> = {
  en: "en_US",
  ja: "ja_JP",
  "zh-Hans": "zh_CN",
  "zh-HK": "zh_HK",
  ar: "ar_AR",
  de: "de_DE",
  es: "es_ES",
  el: "el_GR",
  fr: "fr_FR",
  he: "he_IL",
  hi: "hi_IN",
  hr: "hr_HR",
  it: "it_IT",
  ko: "ko_KR",
  ms: "ms_MY",
  nl: "nl_NL",
  pt: "pt_PT",
  ru: "ru_RU",
  th: "th_TH",
  tr: "tr_TR",
  vi: "vi_VN",
};

export function ogLocale(hreflang: string): string {
  return ogLocales[hreflang] ?? hreflang.replace("-", "_");
}

export function shareTitle(title: string, siteName: string): string {
  const end = ` · ${siteName}`;
  return title.endsWith(end) ? title.slice(0, -end.length) : title;
}

export function isSearchPath(pathname: string): boolean {
  const path = unlocalizePath(pathname);
  return path === "/search" || path === "/search/";
}

export type Indexing =
  | "none"
  | "follow"
  /**
   * A fallback page is indexable with a canonical to English and no hreflang (Google's localized
   * versions guide), so it never competes with the English page.
   */
  | "fallback"
  | "page";

export function indexingFor(input: {
  noindex?: boolean;
  fallback: boolean;
  pathname: string;
}): Indexing {
  if (input.noindex) return "none";
  if (isSearchPath(input.pathname)) return "follow";
  if (input.fallback) return "fallback";
  return "page";
}

export function robotsContent(indexing: Indexing): string | undefined {
  if (indexing === "none") return "noindex";
  if (indexing === "follow") return "noindex, follow";
  return undefined;
}

type Node = Record<string, unknown>;

const articleTypes = new Set(["BlogPosting", "NewsArticle", "Article", "TechArticle"]);

const typesOf = (node: Node): string[] => {
  const t = node["@type"];
  return Array.isArray(t) ? t.map(String) : t === undefined ? [] : [String(t)];
};

const str = (v: unknown) => (typeof v === "string" ? v : undefined);

const articleNode = (jsonld: JsonLd | undefined): Node | undefined =>
  jsonld?.["@graph"].find((n) => typesOf(n).some((t) => articleTypes.has(t)));

export function articleTimes(jsonld: JsonLd | undefined): {
  published?: string;
  modified?: string;
} {
  const node = articleNode(jsonld);
  if (!node) return {};
  return { published: str(node.datePublished), modified: str(node.dateModified) };
}

export function articleMeta(jsonld: JsonLd | undefined): {
  published?: string;
  modified?: string;
  section?: string;
  authors: string[];
} {
  const node = articleNode(jsonld);
  if (!node) return { authors: [] };
  const list = Array.isArray(node.author) ? node.author : node.author ? [node.author] : [];
  const authors = (list as Node[])
    .map((a) => str(a.url) ?? str(a.name))
    .filter((a): a is string => a !== undefined);
  return { ...articleTimes(jsonld), section: str(node.articleSection), authors };
}

export type HeadCrumb = Crumb;

export function pageJsonLd(input: {
  jsonld?: JsonLd;
  crumbs: readonly HeadCrumb[];
  site: string;
  siteName: string;
  canonical: string;
}): JsonLd | undefined {
  const { site, canonical } = input;
  const nodes = (input.jsonld?.["@graph"] ?? []).map((n) => ({ ...n }));
  if (input.crumbs.length >= 2) {
    const id = `${canonical}#breadcrumb`;
    const list = input.crumbs.map((c, i) => ({
      name: c.label,
      url: i === input.crumbs.length - 1 || !c.href ? canonical : new URL(c.href, site).href,
    }));
    nodes.push(breadcrumbList(id, list));
    const page = nodes.find((n) =>
      typesOf(n).some((t) => t === "WebPage" || t === "ProfilePage" || t === "CollectionPage"),
    );
    if (page) Object.assign(page, { breadcrumb: { "@id": id } });
  }
  if (nodes.length === 0) return undefined;
  const site0 = websiteId(site);
  const at = nodes.findIndex((n) => n["@id"] === site0);
  if (at >= 0) nodes[at] = { ...website(site, input.siteName), ...nodes[at] };
  else nodes.push(website(site, input.siteName));
  for (const node of nodes) {
    const publisher = node.publisher as { "@id"?: string } | undefined;
    if (publisher?.["@id"] === site0) node.publisher = { "@id": organizationId(site) };
  }
  return { "@context": "https://schema.org", "@graph": nodes };
}
