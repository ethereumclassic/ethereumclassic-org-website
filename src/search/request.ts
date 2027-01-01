import { pageParam } from "../components/search/collect";
import { defaultLocale, enabledLocales } from "../i18n/locales";
import { securityHeaders } from "../security/headers";

export const maxQueryLength = 100;

export type SearchRoute =
  | { kind: "none" }
  | { kind: "static"; locale: string }
  | { kind: "redirect"; location: string }
  | { kind: "search"; locale: string; query: string; page: number };

const searchPath = /^(?:\/([a-z]{2}(?:-[a-z]+)?))?\/search(\/?)$/;

function searchLocale(pathname: string): { locale: string; slash: boolean } | undefined {
  const match = pathname.match(searchPath);
  if (!match) return undefined;
  const [, code, slash] = match;
  if (code === defaultLocale) return undefined;
  if (code && !enabledLocales.some((l) => l.code === code)) return undefined;
  return { locale: code ?? defaultLocale, slash: slash === "/" };
}

export function cleanQuery(value: string | null | undefined): string {
  const query = (value ?? "").replace(/\s+/g, " ").trim();
  return Array.from(query).slice(0, maxQueryLength).join("").trim();
}

export function searchRoute(url: URL): SearchRoute {
  const at = searchLocale(url.pathname);
  if (!at) return { kind: "none" };
  if (!at.slash) return { kind: "redirect", location: `${url.pathname}/${url.search}` };
  const query = cleanQuery(url.searchParams.get("q"));
  if (!query) return { kind: "static", locale: at.locale };
  return {
    kind: "search",
    locale: at.locale,
    query,
    page: pageParam(url.searchParams.get("page")),
  };
}

/**
 * Netlify reads a function's config without running it, so netlify/functions/search.mts spells
 * these paths out. A unit test holds the two lists together.
 */
export function searchPaths(): string[] {
  return enabledLocales.flatMap(({ code }) => {
    const base = code === defaultLocale ? "/search" : `/${code}/search`;
    return [base, `${base}/`];
  });
}

/**
 * Netlify adds its _headers rules only to files it serves itself, so function responses set the
 * security headers here. The CDN cache empties on every deploy.
 */
export function searchHeaders(cache: "results" | "none"): Record<string, string> {
  return {
    "Content-Type": "text/html; charset=utf-8",
    ...securityHeaders,
    "X-Robots-Tag": "noindex, follow",
    ...(cache === "results"
      ? {
          "Cache-Control": "public, max-age=0, must-revalidate",
          "Netlify-CDN-Cache-Control": "public, durable, max-age=300, stale-while-revalidate=600",
          "Netlify-Vary": "query=q|page",
        }
      : { "Cache-Control": "no-store" }),
  };
}
