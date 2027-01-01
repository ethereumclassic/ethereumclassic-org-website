// Entity pages live at the site root, so add every new top-level route, public/ file or locale
// here. Keep free of imports, the markdown Edge Function bundles this file.

export const localeCodes: readonly string[] = [
  "ar",
  "de",
  "el",
  "en",
  "es",
  "fr",
  "he",
  "hi",
  "hr",
  "it",
  "ja",
  "ko",
  "ms",
  "nl",
  "pt",
  "ru",
  "th",
  "tr",
  "vi",
  "zh",
  "zh-yue",
];

/** A name with a dot is matched by its stem as well, so llms is taken because of llms.txt. */
export const reservedIds: ReadonlySet<string> = new Set([
  "404",
  "about",
  "atlas",
  "blog",
  "brand",
  "contributors",
  "explore",
  "feeds",
  "legal",
  "news",
  "og",
  "people",
  "pqai",
  "policy",
  "search",
  "stats",
  "wiki",
  "entities",
  "graph",
  "llms",
  "llms-full",
  "pagefind",
  "robots",
  "rss",
  "schemas",
  "sitemap",
  "sitemap-index",
  "_astro",
  "apple-touch-icon",
  "etc-social-card",
  "pqetc-mark-black",
  "favicon",
  "icon-192",
  "icon-512",
  "legacy-fragments",
  "media",
  "site",
  "_headers",
  "_redirects",
  "all",
  "index",
  "roles",
  "authors",
  "organizations",
  "stubs",
  ...localeCodes,
]);

export const sectionIndexes: Readonly<Record<string, string>> = { videos: "hub" };

export function isReservedId(id: string): boolean {
  if (id.endsWith(".md") || id.endsWith(".json")) return true;
  return reservedIds.has(id) || /^(sitemap|rss)-/.test(id);
}

export function isEntitySegment(segment: string): boolean {
  return !isReservedId(segment) && !segment.startsWith("_") && !segment.includes(".");
}
