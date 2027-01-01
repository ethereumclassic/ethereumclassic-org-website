import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import type { ContentIndex } from "../graph/index-scan";
import { answeredLocales, locales } from "../i18n/locales";
import { pageHeadingIds } from "./headings";
import { type FragmentMap, fragmentMapFile, parseRedirects, redirectsFile } from "./redirects";
import { contentRoutes, isExternal, isServedForm, pathOf, routeExists, servedForm } from "./routes";

export interface RedirectCheckInput {
  redirects: string;
  fragments: FragmentMap;
  publicFiles: Set<string>;
  index: ContentIndex;
  headings?: Map<string, Set<string>>;
}

export interface RedirectCheckResult {
  checked: number;
  errors: string[];
}

export interface RedirectFilterResult {
  input: RedirectCheckInput;
  skippedRedirects: number;
  skippedFragments: number;
}

const localeAliases = new Map([["zh-hk", "zh-yue"]]);
const allLocaleCodes = new Set([...locales.map((locale) => locale.code), ...localeAliases.keys()]);

function oldLocale(path: string): string | undefined {
  const segment = path.match(/^\/([^/?#]+)/)?.[1]?.toLowerCase();
  if (!segment) return undefined;
  return localeAliases.get(segment) ?? (allLocaleCodes.has(segment) ? segment : undefined);
}

export function enabledPath(path: string, enabled: ReadonlySet<string>): boolean {
  const rss = path.match(/^\/rss-([a-z-]+)\.xml(?:[?#].*)?$/i)?.[1]?.toLowerCase();
  if (rss) return enabled.has(localeAliases.get(rss) ?? rss);
  const locale = oldLocale(path);
  return locale === undefined || enabled.has(locale);
}

export function filterRedirectCheckInput(
  input: RedirectCheckInput,
  enabled: ReadonlySet<string> = new Set(answeredLocales.map((locale) => locale.code)),
): RedirectFilterResult {
  let skippedRedirects = 0;
  const redirects = input.redirects
    .split("\n")
    .filter((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return true;
      const [from = "", to = ""] = trimmed.split(/\s+/);
      if (enabledPath(from, enabled) && enabledPath(to, enabled)) return true;
      skippedRedirects++;
      return false;
    })
    .join("\n");
  const fragments: FragmentMap = {};
  let skippedFragments = 0;
  for (const [page, map] of Object.entries(input.fragments)) {
    if (!enabledPath(page, enabled)) {
      skippedFragments += Object.keys(map).length;
      continue;
    }
    const kept: Record<string, string> = {};
    for (const [key, target] of Object.entries(map)) {
      if (enabledPath(target, enabled)) kept[key] = target;
      else skippedFragments++;
    }
    fragments[page] = kept;
  }
  return {
    input: { ...input, redirects, fragments },
    skippedRedirects,
    skippedFragments,
  };
}

export function checkRedirects(input: RedirectCheckInput): RedirectCheckResult {
  const errors: string[] = [];
  let rules: ReturnType<typeof parseRedirects>;
  try {
    rules = parseRedirects(input.redirects);
  } catch (error) {
    return { checked: 0, errors: [(error as Error).message] };
  }
  const routes = contentRoutes(input.index);
  const serves = (target: string) => routeExists(target, routes, input.publicFiles);
  const hasHeading = (path: string, fragment: string): boolean => {
    const ids = input.headings?.get(pathOf(path));
    if (!ids) return true;
    let decoded = fragment;
    try {
      decoded = decodeURIComponent(fragment);
    } catch {
      // keep it as written
    }
    return ids.has(fragment) || ids.has(decoded);
  };
  const targetLands = (target: string): boolean => {
    const hash = target.indexOf("#");
    return isExternal(target) || hash < 0 || hasHeading(target, target.slice(hash + 1));
  };

  for (const rule of rules.values()) {
    if (rule.to.includes(":splat")) {
      const root = rule.to.slice(0, rule.to.indexOf(":splat"));
      if (!serves(root)) errors.push(`${rule.from}: redirects into ${root}, which is not served`);
      continue;
    }
    if (!isExternal(rule.to) && !isServedForm(rule.to))
      errors.push(
        `${rule.from}: redirects to ${rule.to}, the host serves it at ${servedForm(rule.to)}, a second hop`,
      );
    const ruleHash = rule.to.indexOf("#");
    if (!isExternal(rule.to) && ruleHash >= 0 && !hasHeading(rule.to, rule.to.slice(ruleHash + 1)))
      errors.push(`${rule.from}: redirects to ${rule.to}, which has no such heading`);
    if (!isExternal(rule.to) && rules.has(pathOf(rule.to)) && pathOf(rule.to) !== rule.from) {
      errors.push(`${rule.from}: redirects to ${rule.to}, which redirects again`);
    }
    if (!serves(rule.to))
      errors.push(`${rule.from}: redirects to ${rule.to}, which the site does not serve`);
  }

  let checked = rules.size;
  for (const [page, map] of Object.entries(input.fragments)) {
    for (const [key, to] of Object.entries(map)) {
      checked++;
      if (!isExternal(to) && !isServedForm(to))
        errors.push(`${page}#${key}: fragment target ${to} is served at ${servedForm(to)}`);
      if (!serves(to)) errors.push(`${page}#${key}: fragment target ${to} is not served`);
      else if (!targetLands(to))
        errors.push(`${page}#${key}: fragment target ${to} has no such heading`);
    }
  }
  return { checked, errors };
}

async function listFiles(dir: string, base = dir): Promise<string[]> {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listFiles(path, base)));
    else out.push(`/${relative(base, path).split("\\").join("/")}`);
  }
  return out;
}

export async function readRedirectCheckInput(
  root: string,
  index: ContentIndex,
): Promise<RedirectCheckInput> {
  const read = async (rel: string) =>
    existsSync(join(root, rel)) ? readFile(join(root, rel), "utf8") : undefined;
  const fragments = JSON.parse((await read(fragmentMapFile)) ?? "{}") as FragmentMap;
  return {
    redirects: (await read(redirectsFile)) ?? "",
    fragments,
    publicFiles: new Set(await listFiles(join(root, "public"))),
    index,
    headings: pageHeadingIds(root, index),
  };
}
