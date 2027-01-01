import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { parse } from "yaml";
import { decodeEntities } from "../../src/legacy/link-check";
import { recordableUrl } from "../../src/links/archive";
import { videoKey } from "../../src/links/rewrite";
import { listDataFiles } from "../../src/loaders/folder";
import type { Polite } from "./lib/http";
import { plain, putRecord, type Records } from "./lib/records";
import { isEnglish, livePages, readPages } from "./live";

export interface Found {
  date?: string;
  pages: Set<string>;
}

const earlier = (a?: string, b?: string) => (!a ? b : !b ? a : a < b ? a : b);

function note(found: Map<string, Found>, url: string, page: string, date?: string) {
  const entry = found.get(url) ?? { pages: new Set<string>() };
  entry.pages.add(page);
  entry.date = earlier(entry.date, date);
  found.set(url, entry);
}

export function pageDate(html: string, path: string): string | undefined {
  const meta = html.match(/data-pagefind-meta="date:(\d{4}-\d{2}-\d{2})/)?.[1];
  if (meta) return meta;
  return path.match(/^\/blog\/(\d{4}-\d{2}-\d{2})-/)?.[1];
}

export function pageLinks(html: string): string[] {
  const out: string[] = [];
  const body = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
  for (const m of body.matchAll(/<a\b[^>]*\shref\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi)) {
    const tag = m[0];
    const original = tag.match(/\sdata-original="([^"]*)"/)?.[1];
    if (/\sdata-archive-link\b/.test(tag)) continue;
    const url = recordableUrl(decodeEntities(original ?? m[1] ?? m[2] ?? ""));
    if (url) out.push(url);
  }
  for (const m of body.matchAll(/<figure\b[^>]*data-directive="video"[^>]*>/gi)) {
    const provider = m[0].match(/data-provider="([^"]*)"/)?.[1] ?? "";
    const id = decodeEntities(m[0].match(/data-video-id="([^"]*)"/)?.[1] ?? "");
    const key = videoKey(provider, id);
    if (key) out.push(key);
  }
  return out;
}

/** The links on the English pages, those changed since `since` or all of them without it. */
export async function scanSite(
  site: string,
  lanes: readonly Polite[],
  options: { since?: string; log: (line: string) => void },
): Promise<Map<string, Found>> {
  const found = new Map<string, Found>();
  const { since } = options;
  const pages = (await livePages(site, lanes[0] as Polite)).filter(
    (page) => isEnglish(page.path) && (!since || !page.lastmod || page.lastmod >= since),
  );
  const failed = await readPages(
    site,
    pages,
    lanes,
    ({ path }, html) => {
      const date = pageDate(html, path);
      for (const url of pageLinks(html)) note(found, url, path, date);
    },
    options.log,
  );
  options.log(`scan: ${pages.length} pages read${failed ? `, ${failed} failed` : ""}`);
  if (failed > pages.length / 10)
    throw new Error(`${failed} of ${pages.length} pages did not answer`);
  return found;
}

export async function recordDates(contentRoot: string): Promise<Map<string, string>> {
  const dates = new Map<string, string>();
  for (const dir of ["news", "resources", "videos"]) {
    for (const { path } of await listDataFiles(join(contentRoot, dir), [".yaml", ".yml"])) {
      const data = parse(await readFile(path, "utf8")) as Record<string, unknown> | null;
      if (!data || typeof data.date !== "string") continue;
      const urls: string[] = [];
      if (typeof data.url === "string") urls.push(data.url);
      if (dir === "videos" && typeof data.provider === "string" && typeof data.id === "string") {
        const key = videoKey(data.provider, data.id);
        if (key) urls.push(key);
      }
      for (const raw of urls) {
        const url = recordableUrl(raw);
        if (url) dates.set(url, earlier(dates.get(url), data.date) ?? data.date);
      }
    }
  }
  return dates;
}

export interface ScanResult {
  found: number;
  created: number;
  redated: number;
}

export async function syncRecords(
  contentRoot: string,
  records: Records,
  found: Map<string, Found>,
  dates: Map<string, string>,
  options: { dryRun?: boolean; log?: (line: string) => void } = {},
): Promise<ScanResult> {
  let created = 0;
  let redated = 0;
  for (const [url, entry] of [...found].sort(([a], [b]) => (a < b ? -1 : 1))) {
    const date = earlier(entry.date, dates.get(url));
    const existing = records.get(url);
    if (!existing) {
      await putRecord(
        contentRoot,
        records,
        { url, citedAt: date, status: "unknown", origin: "auto" },
        options,
      );
      created++;
    } else if (
      existing.origin === "auto" &&
      date &&
      (!existing.citedAt || date < existing.citedAt)
    ) {
      await putRecord(contentRoot, records, { ...plain(existing), citedAt: date }, options);
      redated++;
    }
  }
  options.log?.(
    `scan: ${found.size} external addresses, ${created} new records, ${redated} given an earlier citedAt`,
  );
  return { found: found.size, created, redated };
}
