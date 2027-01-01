import { copyFile, link, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import * as pagefind from "pagefind";
import { contentRoot } from "../content-root";
import { getGraph } from "../graph/index";
import { titleIn } from "../graph/index-scan";
import { listed } from "../graph/select";
import { defaultLocale, getLocale } from "../i18n/locales";
import { mapLimit } from "../loaders/concurrency";
import { indexedPages } from "./indexed-pages";

export class SearchIndexError extends Error {
  override name = "SearchIndexError";
}

export interface SearchRecord {
  url: string;
  content: string;
  language: string;
  meta: Record<string, string>;
  filters: Record<string, string[]>;
}

export async function searchRecords(root: string = contentRoot()): Promise<SearchRecord[]> {
  const graph = await getGraph(root);
  const out: SearchRecord[] = [];
  for (const node of graph.nodes.values()) {
    if (!node.externalUrl || !listed(node)) continue;
    if (node.kind !== "news" && node.kind !== "resource") continue;
    const locale = node.language ?? defaultLocale;
    const { hreflang: language, enabled } = getLocale(locale);
    if (!enabled) continue;
    const title = titleIn(node, locale);
    const summary = node.summaries[locale] ?? node.summaries[defaultLocale];
    const year = node.date?.slice(0, 4);
    out.push({
      url: node.externalUrl,
      // A Pagefind record needs content, so one with no summary repeats its title and toHit drops
      // the excerpt.
      content: summary ?? title,
      language,
      meta: {
        title,
        ...(summary ? { summary } : {}),
        ...(node.source ? { source: node.source } : {}),
        ...(node.date ? { date: node.date } : {}),
      },
      filters: {
        type: [node.kind],
        locale: [locale],
        ...(node.subkind && node.kind === "resource" ? { kind: [node.subkind] } : {}),
        ...(year ? { year: [year] } : {}),
      },
    });
  }
  return out.sort((a, b) => a.url.localeCompare(b.url));
}

export default function pagefindIndex(): AstroIntegration {
  return {
    name: "neoclassic-pagefind",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const started = Date.now();
        const { index, errors } = await pagefind.createIndex({});
        if (!index) throw new SearchIndexError(`Pagefind did not start\n${errors.join("\n")}`);
        const only = indexedPages();
        const source = only ? await linkPages(dist, only) : dist;
        try {
          const pages = await index.addDirectory({ path: source });
          if (pages.errors.length) {
            throw new SearchIndexError(`Pagefind failed on dist/\n${pages.errors.join("\n")}`);
          }
          const records = await searchRecords();
          for (const record of records) {
            const added = await index.addCustomRecord(record);
            if (added.errors.length) {
              throw new SearchIndexError(`${record.url}: ${added.errors.join(", ")}`);
            }
          }
          const written = await index.writeFiles({ outputPath: join(dist, "pagefind") });
          if (written.errors.length) {
            throw new SearchIndexError(`Pagefind could not write\n${written.errors.join("\n")}`);
          }
          // The search function imports pagefind.js, which is ESM, and without this package.json
          // Node reads it as CommonJS and fails.
          await writeFile(join(dist, "pagefind", "package.json"), '{ "type": "module" }\n');
          if (pages.page_count === 0) throw new SearchIndexError("Pagefind indexed no pages");
          logger.info(
            `indexed ${pages.page_count} pages and ${records.length} news links and resources in ${Date.now() - started} ms`,
          );
        } finally {
          await pagefind.close();
          if (source !== dist) await rm(source, { recursive: true, force: true });
        }
      },
    },
  };
}

/**
 * Hard links keep the same URLs. The folder sits beside dist/, not in the system temp folder, so
 * the links stay on one disk.
 */
async function linkPages(dist: string, pages: readonly string[]): Promise<string> {
  const into = join(dirname(dist), ".pagefind-pages");
  await rm(into, { recursive: true, force: true });
  await mapLimit(pages, 32, async (page) => {
    const to = join(into, page);
    await mkdir(dirname(to), { recursive: true });
    await link(join(dist, page), to).catch(() => copyFile(join(dist, page), to));
  });
  return into;
}
