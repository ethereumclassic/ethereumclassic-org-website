import { hubSearch, keywordSearch, type PagefindApi, type PagefindResult } from "./pagefind";
import {
  hasMatch,
  hubMatches,
  keywordMatches,
  type PagefindData,
  rankHits,
  type SearchHit,
  toHit,
  toHits,
} from "./search-model";

export interface Collected {
  hits: SearchHit[];
  total: number;
  read: number;
}

export interface SliceLimits {
  show: number;
  load: number;
}

export interface Found {
  results: PagefindResult[];
  hubs: PagefindResult[];
  keyed: PagefindResult[];
}

/**
 * Pagefind ranks hubs low because they are mostly lists, so a second search covers hubs and FAQ
 * pages only. A third finds pages with the whole query as a keyword, wherever they rank.
 */
export async function searchAll(
  pagefind: Pick<PagefindApi, "search">,
  term: string,
): Promise<Found | null> {
  const [search, hubs, keyed] = await Promise.all([
    pagefind.search(term),
    pagefind.search(term, hubSearch),
    pagefind.search(null, keywordSearch(term)),
  ]);
  if (!search) return null;
  return { results: search.results, hubs: hubs?.results ?? [], keyed: keyed?.results ?? [] };
}

function hitsOf(data: PagefindData, term: string, score: number): SearchHit[] {
  const page = toHit(data);
  const hits = hubMatches(page, term) || keywordMatches(page, term) ? [page] : toHits(data);
  return hits.map((hit) => ({ ...hit, score }));
}

const hubsRead = 6;

export async function collectFirst(
  { results, hubs, keyed }: Found,
  term: string,
  limits: SliceLimits,
): Promise<Collected> {
  const loaded = results.slice(0, limits.load);
  const ids = new Set(loaded.map((r) => r.id));
  const extra = new Map(
    [...hubs.slice(0, hubsRead), ...keyed].filter((r) => !ids.has(r.id)).map((r) => [r.id, r]),
  );
  const read = (list: Iterable<PagefindResult>) =>
    Promise.all([...list].map(async (r) => ({ data: await r.data(), score: r.score })));
  const [first, lifted] = await Promise.all([read(loaded), read(extra.values())]);
  const kept = first.filter(({ data }) => hasMatch(data, term));
  const named = lifted
    .map(({ data, score }) => ({ ...toHit(data), score }))
    .filter((hit) => hubMatches(hit, term) || keywordMatches(hit, term));
  const found = new Set(results.map((r) => r.id));
  return {
    hits: rankHits(
      [...kept.flatMap(({ data, score }) => hitsOf(data, term, score)), ...named],
      term,
    ).slice(0, limits.show),
    total:
      results.length - (first.length - kept.length) + keyed.filter((r) => !found.has(r.id)).length,
    read: loaded.length,
  };
}

export async function collectMore(
  results: readonly PagefindResult[],
  term: string,
  now: Collected,
  load: number,
): Promise<Collected> {
  const next = results.slice(now.read, now.read + load);
  const data = await Promise.all(next.map((r) => r.data()));
  const kept = data.flatMap((d, i) =>
    hasMatch(d, term) ? [{ data: d, score: next[i]?.score ?? 0 }] : [],
  );
  const drawn = new Set(now.hits.map((hit) => hit.url));
  return {
    hits: [
      ...now.hits,
      ...kept
        .flatMap(({ data, score }) => hitsOf(data, term, score))
        .filter((hit) => !drawn.has(hit.url)),
    ],
    total: now.total - (data.length - kept.length),
    read: now.read + next.length,
  };
}

export async function collectPages(
  results: readonly PagefindResult[],
  term: string,
  first: Collected,
  pages: number,
  load: number,
): Promise<Collected> {
  let collected = first;
  for (let page = 2; page <= pages; page++) {
    collected = await collectMore(results, term, collected, load);
  }
  return collected;
}

export const searchLimits = {
  header: { show: 8, load: 20 },
  page: { show: 50, load: 50 },
};

/** The cap bounds the work one request can ask of the server, as each page loads 50 more fragments. */
export const maxPage = 10;

export function pageParam(value: string | null | undefined): number {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? Math.min(page, maxPage) : 1;
}
