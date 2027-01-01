import type { SitemapItem, SitemapOptions } from "@astrojs/sitemap";
import { defaultLocale, enabledLocales } from "../i18n/locales";
import { isEnglishOnly, localeOfPath, localizePath, unlocalizePath } from "../i18n/paths";
import { isEntitySegment } from "../schemas/reserved-ids";
import { sitePageInfo } from "./lastmod";

export { creditDates, latest, type PageInfo, pageInfo } from "./lastmod";

const excluded = new Set(["/404/", "/404.html/", "/search/", "/videos/404/"]);

export function alternates(
  site: string,
  path: string,
  locales?: readonly string[],
): { url: string; lang: string }[] {
  const english = unlocalizePath(path);
  return [
    ...enabledLocales
      .filter((l) => !locales || locales.includes(l.code))
      .map((l) => ({
        url: new URL(localizePath(english, l.code), site).href,
        lang: l.hreflang,
      })),
    { url: new URL(localizePath(english, defaultLocale), site).href, lang: "x-default" },
  ];
}

export const sitemapCollections = ["explore", "blog", "videos"] as const;

export function sitemapChunk(url: string): string {
  const path = new URL(url).pathname;
  const locale = localeOfPath(path);
  if (locale !== defaultLocale) return locale;
  const segments = path.split("/").filter(Boolean);
  const first = segments[0] ?? "";
  if (segments.length === 1 && isEntitySegment(first)) return "explore";
  return (sitemapCollections as readonly string[]).includes(first) ? first : "pages";
}

export function sitemapChunks(): Record<string, (item: SitemapItem) => SitemapItem | undefined> {
  const names = [
    ...sitemapCollections,
    ...enabledLocales.filter((l) => l.code !== defaultLocale).map((l) => l.code),
  ];
  return Object.fromEntries(
    names.map((name) => [
      name,
      (item: SitemapItem) => (sitemapChunk(item.url) === name ? item : undefined),
    ]),
  );
}

export function sitemapOptions(): SitemapOptions {
  return {
    filter: (url) => {
      const path = new URL(url).pathname;
      const page = unlocalizePath(path);
      return !excluded.has(page) && !page.startsWith("/__") && !/\.[a-z]+$/.test(path);
    },
    chunks: sitemapChunks(),
    serialize: async (item: SitemapItem) => {
      const url = new URL(item.url);
      const english = unlocalizePath(url.pathname);
      const page = (await sitePageInfo()).get(english);
      if (page && !page.listed) return undefined;
      const locales = isEnglishOnly(english) ? [defaultLocale] : page?.locales;
      if (locales && !locales.includes(localeOfPath(url.pathname))) return undefined;
      return {
        ...item,
        links: alternates(url.origin, url.pathname, locales),
        ...(page?.lastmod ? { lastmod: page.lastmod } : {}),
      };
    },
  };
}
