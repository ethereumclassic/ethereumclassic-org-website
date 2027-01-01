import { type PagefindData, queryKey } from "./search-model";

export interface PagefindResult {
  id: string;
  score: number;
  data: () => Promise<PagefindData>;
}

export interface PagefindApi {
  options: (options: Record<string, unknown>) => Promise<void>;
  init: () => Promise<void>;
  preload: (term: string, options?: Record<string, unknown>) => Promise<void>;
  search: (
    term: string | null,
    options?: Record<string, unknown>,
  ) => Promise<{ results: PagefindResult[] } | null>;
}

export const hubSearch = { filters: { type: { any: ["hub", "faq"] } } };

export const keywordSearch = (term: string) => ({
  filters: { keyword: { any: [queryKey(term)] } },
});

export const metaWeights = { title: 5, aliases: 4, keywords: 4, summary: 2 };

let loading: Promise<PagefindApi> | undefined;

export function loadPagefind(bundle = "/pagefind/pagefind.js"): Promise<PagefindApi> {
  loading ??= (async () => {
    let api: PagefindApi;
    try {
      api = (await import(/* @vite-ignore */ bundle)) as PagefindApi;
    } catch (error) {
      if (import.meta.env.MODE !== "development") throw error;
      return (await import("./dev-pagefind")).devPagefind;
    }
    await api.options({ ranking: { metaWeights }, excerptLength: 24 });
    await api.init();
    return api;
  })();
  loading.catch(() => {
    loading = undefined;
  });
  return loading;
}

/**
 * The bundle is five requests in sequence, seconds on a cold load, so it starts before the first
 * keystroke.
 */
export function warmPagefind(): void {
  loadPagefind().catch(() => {});
}

const commonWords = ["etc", "ethereum", "classic", "wallet", "mining", "ecip", "fork", "node"];

let primed = false;

export function primePagefind(): void {
  if (primed) return;
  primed = true;
  loadPagefind()
    .then((pagefind) => {
      for (const word of commonWords) pagefind.preload(word).catch(() => {});
      pagefind.preload(commonWords[0] ?? "etc", hubSearch).catch(() => {});
      pagefind.preload(commonWords[0] ?? "etc", keywordSearch("etc")).catch(() => {});
    })
    .catch(() => {
      primed = false;
    });
}

export function warmPagefindWhenIdle(delay = 0): () => void {
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
  ).connection;
  if (connection?.saveData || /(^|-)(2g|3g)$/.test(connection?.effectiveType ?? "")) {
    return () => {};
  }
  let idle: number | undefined;
  const timer = window.setTimeout(() => {
    if (typeof requestIdleCallback === "function") idle = requestIdleCallback(warmPagefind);
    else warmPagefind();
  }, delay);
  return () => {
    clearTimeout(timer);
    if (idle !== undefined) cancelIdleCallback(idle);
  };
}
