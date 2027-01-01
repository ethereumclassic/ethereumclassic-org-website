import { collectFirst, collectPages, searchAll, searchLimits } from "../components/search/collect";
import { isExplorerQuery } from "../components/search/search-model";
import { getLocale } from "../i18n/locales";
import type { ServerPagefind } from "./pagefind-node";
import { bareFallback, type Outcome, renderSearchPage } from "./render";
import { type SearchRoute, searchHeaders } from "./request";

export interface SearchSources {
  template: (locale: string) => Promise<string>;
  pagefind: (hreflang: string) => Promise<ServerPagefind>;
  onError?: (error: unknown) => void;
}

async function outcomeFor(
  route: Extract<SearchRoute, { kind: "search" }>,
  sources: SearchSources,
): Promise<Outcome> {
  if (isExplorerQuery(route.query)) return { kind: "chain" };
  try {
    const pagefind = await sources.pagefind(getLocale(route.locale).hreflang);
    const search = await searchAll(pagefind, route.query);
    if (!search) return { kind: "failed" };
    const first = await collectFirst(search, route.query, searchLimits.page);
    const collected = await collectPages(
      search.results,
      route.query,
      first,
      route.page,
      searchLimits.page.load,
    );
    return { kind: "results", collected };
  } catch (error) {
    sources.onError?.(error);
    return { kind: "failed" };
  }
}

export async function serveSearch(
  route: SearchRoute,
  sources: SearchSources,
): Promise<Response | undefined> {
  if (route.kind === "none") return undefined;
  if (route.kind === "redirect") {
    return new Response(null, {
      status: 301,
      headers: { Location: route.location, ...searchHeaders("results") },
    });
  }
  let template: string;
  try {
    template = await sources.template(route.locale);
  } catch (error) {
    sources.onError?.(error);
    const query = route.kind === "search" ? route.query : "";
    return new Response(bareFallback(route.locale, query), {
      status: 503,
      headers: searchHeaders("none"),
    });
  }
  if (route.kind === "static") {
    return new Response(template, { status: 200, headers: searchHeaders("results") });
  }
  const outcome = await outcomeFor(route, sources);
  try {
    const body = renderSearchPage(template, { ...route, outcome });
    const failed = outcome.kind === "failed";
    return new Response(body, {
      status: failed ? 503 : 200,
      headers: searchHeaders(failed ? "none" : "results"),
    });
  } catch (error) {
    sources.onError?.(error);
    return new Response(bareFallback(route.locale, route.query), {
      status: 503,
      headers: searchHeaders("none"),
    });
  }
}
