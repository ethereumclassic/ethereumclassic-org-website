// Everything that comes from the request must go through React's escaping or escapeHtmlQuotes.

import { createElement } from "react";
// The edge build needs no Node built-ins, so the function bundles it as plain ESM.
import { renderToStaticMarkup } from "react-dom/server.edge";
import type { Collected } from "../components/search/collect";
import { maxPage } from "../components/search/collect";
import { Results } from "../components/search/SearchResults";
import { duckDuckGoUrl, isChainQuery, searchHref } from "../components/search/search-model";
import { doneState } from "../components/search/search-types";
import { searchStrings } from "../components/search/strings";
import { escapeHtmlQuotes } from "../html";
import { localizePath } from "../i18n/paths";
import { pageTitle, ui } from "../i18n/ui";

export class SearchTemplateError extends Error {
  override name = "SearchTemplateError";
}

/** The dev server adds data-astro-source-* attributes, so any may follow the name. */
const placeholder = /<div data-search-server(?:="")?(?:\s[^>]*)?>[\s\S]*?<\/div>/;

const pageField =
  /(<form\b[^>]*data-search="page"[^>]*>[\s\S]*?<input\b)([^>]*?\bname="q"[^>]*?)(\s*\/?>)/;

export type Outcome =
  | { kind: "results"; collected: Collected }
  | { kind: "chain" }
  | { kind: "failed" };

export interface RenderInput {
  locale: string;
  query: string;
  page: number;
  outcome: Outcome;
}

export function hasPlaceholder(template: string): boolean {
  return placeholder.test(template) && pageField.test(template);
}

export function resultsBlock({ locale, query, page, outcome }: RenderInput): string {
  const t = ui(locale);
  const strings = searchStrings(t);
  const action = localizePath("/search/", locale);
  const searchUrl = searchHref(action, query);
  let inner: string;
  if (outcome.kind === "failed") {
    inner = `<p data-search-status="error">${escapeHtmlQuotes(t.search.failed)}</p>${linkListHtml(
      fallbackLinks(locale, query),
    )}`;
  } else {
    const collected = outcome.kind === "results" ? outcome.collected : undefined;
    inner = renderToStaticMarkup(
      createElement(Results, {
        variant: "page",
        state: collected ? doneState(query, collected) : { status: "idle" },
        chain: outcome.kind === "chain" && isChainQuery(query),
        term: query,
        searchUrl,
        explorers: localizePath("/explorers/", locale),
        strings,
        moreHref: page < maxPage ? `${searchUrl}&page=${page + 1}` : null,
      }),
    );
  }
  return `<div data-search-server=""><div data-search-results="">${inner}</div></div>`;
}

export function renderSearchPage(template: string, input: RenderInput): string {
  if (!hasPlaceholder(template)) {
    throw new SearchTemplateError("the search page has no data-search-server block or no field");
  }
  const value = ` value="${escapeHtmlQuotes(input.query)}"`;
  return template
    .replace(placeholder, () => resultsBlock(input))
    .replace(
      pageField,
      (_, head: string, attributes: string, end: string) =>
        `${head}${attributes.replace(/\svalue="[^"]*"/, "")}${value}${end}`,
    );
}

export function bareFallback(locale: string, query: string): string {
  const t = ui(locale);
  return `<!doctype html><html lang="${escapeHtmlQuotes(locale)}"><head><meta charset="utf-8"><meta name="robots" content="noindex, follow"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtmlQuotes(
    pageTitle(t.search.title, t),
  )}</title></head><body><main><h1>${escapeHtmlQuotes(t.search.title)}</h1><p>${escapeHtmlQuotes(
    t.search.failed,
  )}</p>${linkListHtml(fallbackLinks(locale, query))}</main></body></html>`;
}

function fallbackLinks(locale: string, query: string): [string, string][] {
  const t = ui(locale);
  return [
    [localizePath("/explore/", locale), t.nav.explore],
    [localizePath("/news/", locale), t.nav.news],
    [duckDuckGoUrl(query), t.search.duckDuckGo],
  ];
}

function linkListHtml(links: readonly [string, string][]): string {
  return `<ul>${links
    .map(
      ([href, label]) =>
        `<li><a href="${escapeHtmlQuotes(href)}">${escapeHtmlQuotes(label)}</a></li>`,
    )
    .join("")}</ul>`;
}
