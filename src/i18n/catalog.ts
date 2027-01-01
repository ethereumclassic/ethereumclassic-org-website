import { brandTables } from "./brand";
import { landingTables } from "./landing";
import { pqaiTables } from "./pqai";
import { capitalise, humanise, uiTables } from "./ui";
import { localeUi } from "./ui-locales";
import { newsTables } from "./ui-news";
import { pagesTables } from "./ui-pages";
import { wikiTables } from "./ui-wiki";

export const blocks = ["ui", "wiki", "news", "pages", "landing", "pqai", "brand"] as const;
export type Block = (typeof blocks)[number];

const tables: Record<Block, { en: unknown; full: Record<string, unknown> }> = {
  ui: uiTables,
  wiki: wikiTables,
  news: newsTables,
  pages: pagesTables,
  landing: landingTables,
  pqai: pqaiTables,
  brand: brandTables,
};

const ownFile = (block: Block) => block === "landing" || block === "pqai" || block === "brand";

export function englishBlock(block: Block): unknown {
  return tables[block].en;
}

export function localeBlock(block: Block, locale: string): unknown {
  const full = tables[block].full[locale];
  if (full !== undefined || ownFile(block)) return full;
  return localeUi(locale)?.[block];
}

export function blockFile(block: Block, locale: string): string {
  const full = locale === "ja" || locale === "he";
  if (ownFile(block)) return `src/i18n/${block}-${locale}.ts`;
  if (block === "ui" || !full) return `src/i18n/ui-${locale}.ts`;
  return `src/i18n/ui-${block}.ts`;
}

export const englishFiles = [
  "src/i18n/ui.ts",
  "src/i18n/ui-wiki.ts",
  "src/i18n/ui-news.ts",
  "src/i18n/ui-pages.ts",
  "src/i18n/landing.ts",
  "src/i18n/pqai.ts",
  "src/i18n/brand.ts",
] as const;

export const emptyIsMissing = (block: Block) => block === "landing";

/**
 * Open maps, where a locale may add keys the English table leaves out because English reads the
 * key itself. The function gives that English for a key.
 */
export const openMaps: Readonly<Record<string, (key: string) => string>> = {
  "ui:relationLabels": (key) => key,
  "ui:credits.roles": (key) => capitalise(key),
  "ui:values": (key) => humanise(key),
};
