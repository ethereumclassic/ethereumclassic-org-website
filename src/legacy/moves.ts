import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ContentIndex } from "../graph/index-scan";
import { enabledLocales, offLocales } from "../i18n/locales";
import { localizePath } from "../i18n/paths";
import { recordedKeys } from "../live/history";
import { historyHref } from "../live/history-view";
import { splitFrontmatter } from "../loaders/frontmatter";
import { isReservedId } from "../schemas/reserved-ids";
import type { RedirectRule } from "./redirects";
import {
  chartsRoute,
  entityRoute,
  forksRoute,
  historyRoute,
  newsYearRoutes,
  servedForm,
  videosNotFoundRoute,
} from "./routes";

export async function redirectFromMap(
  root: string,
  entries: Iterable<{ id: string; file: string }>,
): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  for (const entry of entries) {
    const text = await readFile(join(root, entry.file), "utf8");
    const { data } = splitFrontmatter(text, entry.file);
    const list = Array.isArray(data.redirectFrom) ? (data.redirectFrom as string[]) : [];
    for (const from of list) {
      const held = out.get(from);
      if (held && held !== entry.id)
        throw new Error(`${from} is in redirectFrom of both ${held} and ${entry.id}`);
      out.set(from, entry.id);
    }
  }
  return out;
}

const wikiPages: Record<string, string> = {
  "/wiki": "/explore",
  "/wiki/all": "/sitemap/a-z",
  "/wiki/stubs": "/explore/stubs",
  "/explore/all": "/sitemap/a-z",
  "/policy": "/legal#policy",
  "/privacy": "/legal#privacy",
  "/contributors": "/people/contributors",
  "/explore/roles": "/people/roles",
  "/forks": forksRoute,
  "/wiki/forks": forksRoute,
};

const newsFilterMoves: Record<string, string> = { posts: "blog", editorial: "blog" };

const bare = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

export interface MoveRulesInput {
  index: ContentIndex;
  redirectFrom: ReadonlyMap<string, string>;
  taken: ReadonlySet<string>;
}

const missedPaths: Record<string, string> = {
  "/ms/panduan/metamask": "/ms/using-metamask-with-etc",
  "/ms/perlombongan/perkakasan": "/ms/mining-hardware-guide",
  "/ms/perlombongan/perisian": "/ms/mining-software",
  "/ms/kenapa-klasik/bukti-kerja": "/ms/why-proof-of-work",
  "/ms/perkhidmatan": "/ms/services",
  "/nl/diensten/apps": "/nl/apps",
  "/ko/개발/도구": "/ko/developer-tools",
};

export function moveRules({ index, redirectFrom, taken }: MoveRulesInput): RedirectRule[] {
  const rules: RedirectRule[] = [];
  const seen = new Set(taken);
  const add = (from: string, to: string, status = 301) => {
    const source = bare(from);
    if (seen.has(source) || seen.has(`${source}/`)) return;
    seen.add(source);
    rules.push({ from: source, to: servedForm(to), status });
  };
  const locales = enabledLocales.map((l) => l.code);

  for (const [from, to] of Object.entries(wikiPages)) {
    for (const locale of locales) add(localizePath(from, locale), localizePath(to, locale));
  }

  // redirectFrom goes first, so a merged id's old /wiki/ address goes to the entity that took it.
  for (const [from, id] of [...redirectFrom.entries()].sort(([a], [b]) => (a < b ? -1 : 1))) {
    if (bare(from) === entityRoute(id)) continue;
    if (index.entries.has(bare(from).slice(1)))
      throw new Error(`${from} is in redirectFrom of ${id} but still serves a page`);
    const flat = bare(from).match(/^\/wiki\/([^/]+)$/)?.[1];
    if (flat && index.entries.has(flat))
      throw new Error(`${from} is in redirectFrom of ${id} but ${flat} still serves a page`);
    for (const locale of locales) {
      add(localizePath(from, locale), localizePath(entityRoute(id), locale));
      if (flat && !isReservedId(flat))
        add(localizePath(`/${flat}`, locale), localizePath(entityRoute(id), locale));
    }
  }

  for (const question of [...index.questions.values()].sort((x, y) => (x.id < y.id ? -1 : 1))) {
    const page = index.entries.get(question.page);
    const to = `${entityRoute(question.page)}#${question.id}`;
    for (const locale of locales) {
      add(localizePath(`/${question.id}`, locale), localizePath(to, locale));
      const twinLocale = page?.locales.includes(locale) ? locale : "en";
      add(
        localizePath(`/${question.id}.md`, locale),
        localizePath(`/${question.page}.md`, twinLocale),
      );
    }
  }

  const years = [...newsYearRoutes(index)]
    .map((route) => route.match(/^\/news\/blog\/(\d{4})$/)?.[1])
    .filter((year): year is string => Boolean(year))
    .sort();
  for (const [old, now] of Object.entries(newsFilterMoves)) {
    for (const locale of locales) {
      add(localizePath(`/news/${old}`, locale), localizePath(`/news/${now}`, locale));
      for (const year of years) {
        add(
          localizePath(`/news/${old}/${year}`, locale),
          localizePath(`/news/${now}/${year}`, locale),
        );
      }
    }
  }

  const newsYears = [...newsYearRoutes(index)]
    .map((route) => route.match(/^\/news\/(\d{4})$/)?.[1])
    .filter((year): year is string => Boolean(year))
    .sort();
  for (const locale of locales) {
    add(localizePath("/news/all", locale), localizePath("/news", locale));
    for (const year of newsYears) {
      add(localizePath(`/news/all/${year}`, locale), localizePath(`/news/${year}`, locale));
    }
  }

  for (const locale of locales) {
    add(localizePath(historyRoute, locale), localizePath(chartsRoute, locale));
    for (const key of recordedKeys)
      add(localizePath(`${historyRoute}/${key}`, locale), localizePath(historyHref(key), locale));
  }

  add("/sitemap-wiki-0.xml", "/sitemap-explore-0.xml");

  add("/rss-blog.xml", "/feeds/blog.xml");
  add("/rss-links.xml", "/feeds/links.xml");
  add("/page-data/rss.xml/page-data.json", "/rss.xml");
  for (const locale of locales) {
    if (locale !== "en") add(`/page-data/rss-${locale}.xml/page-data.json`, `/rss-${locale}.xml`);
  }
  add("/favicon-32x32.png", "/favicon.ico");
  for (const [from, to] of Object.entries(missedPaths)) {
    add(from, to);
    // A browser asks for the path percent-encoded, and the rule is matched as written.
    if (encodeURI(from) !== from) add(encodeURI(from), to);
  }

  // These zh-hk splats go last, since Netlify takes the first rule that matches.
  if (locales.includes("zh-yue")) {
    for (const alias of ["zh-hk", "zh-HK"]) {
      add(`/${alias}`, "/zh-yue");
      rules.push({ from: `/${alias}/*`, to: "/zh-yue/:splat", status: 301 });
    }
  }

  for (const { code } of offLocales) {
    for (const prefix of code === "zh-yue" ? [code, "zh-hk", "zh-HK"] : [code]) {
      add(`/${prefix}`, "/", 302);
      rules.push({ from: `/${prefix}/*`, to: "/:splat", status: 302 });
    }
  }
  // Splats go last, since the first match wins.
  for (const locale of locales) {
    const root = localizePath("/", locale).replace(/\/$/, "");
    rules.push({ from: `${root}/wiki/*`, to: `${root}/:splat`, status: 301 });
  }
  return rules;
}

/**
 * Netlify serves a section's own 404 page only through a status 404 rewrite. These go last, since
 * the first match wins and real redirects must win.
 */
export function notFoundRules(): RedirectRule[] {
  const to = `${videosNotFoundRoute}/index.html`;
  return enabledLocales.map((l) => ({
    from: `${localizePath("/videos/", l.code)}*`,
    to,
    status: 404,
  }));
}

export function joinRedirects(
  publicText: string,
  moves: readonly RedirectRule[],
  notFound: readonly RedirectRule[] = notFoundRules(),
): string {
  const lines = [
    publicText.replace(/\n*$/, ""),
    "",
    "# The site's own moves, written by src/legacy/moves.ts from the content index at build time.",
    ...moves.map((rule) => `${rule.from} ${rule.to} ${rule.status}`),
    "",
    "# The sections' own not found pages, last so every redirect above wins.",
    ...notFound.map((rule) => `${rule.from} ${rule.to} ${rule.status}`),
  ];
  return `${lines.join("\n").replace(/^\n+/, "")}\n`;
}
