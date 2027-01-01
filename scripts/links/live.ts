import { locales } from "../../src/i18n/locales";
import { decodeEntities } from "../../src/legacy/link-check";
import type { Polite } from "./lib/http";

export interface LivePage {
  path: string;
  lastmod?: string;
}

const otherLocales = new Set(locales.map((l) => l.code).filter((code) => code !== "en"));

export const isEnglish = (path: string) => !otherLocales.has(path.split("/")[1] ?? "");

async function text(http: Polite, url: string): Promise<string> {
  const response = await http.get(url, { headers: { accept: "text/html, application/xml" } });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
}

const locs = (xml: string) =>
  [...xml.matchAll(/<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => ({
    path: new URL(decodeEntities(m[1] as string)).pathname,
    lastmod: m[2]?.slice(0, 10),
  }));

/** Every page in the site's sitemaps, which name the real domain wherever the site answers. */
export async function livePages(site: string, http: Polite): Promise<LivePage[]> {
  const index = await text(http, new URL("/sitemap-index.xml", site).href);
  const pages: LivePage[] = [];
  for (const { path } of locs(index)) {
    pages.push(...locs(await text(http, new URL(path, site).href)));
  }
  if (!pages.length) throw new Error(`${site} lists no pages in its sitemaps`);
  return pages;
}

/** Hands each page's HTML to `read`. A page that does not answer is reported and left out. */
export async function readPages(
  site: string,
  pages: readonly LivePage[],
  lanes: readonly Polite[],
  read: (page: LivePage, html: string) => void,
  log: (line: string) => void,
): Promise<number> {
  const queue = [...pages];
  let failed = 0;
  await Promise.all(
    lanes.map(async (http) => {
      for (let page = queue.shift(); page; page = queue.shift()) {
        try {
          read(page, await text(http, new URL(page.path, site).href));
        } catch (error) {
          failed++;
          log(`scan: ${page.path}, ${(error as Error).message}`);
        }
      }
    }),
  );
  return failed;
}
