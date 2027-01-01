import { existsSync, statSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { decodeEntities } from "../html";
import { unlocalizePath } from "../i18n/paths";
import { inOrder } from "../loaders/concurrency";
import { inlineScriptHashes } from "../security/inline-scripts";
import { siteHosts } from "../site";
import { pageAssetNames } from "./dist-check";
import {
  type FragmentMap,
  fragmentKey,
  isNotFoundRule,
  parseRedirects,
  type RedirectRule,
  redirectMatcher,
} from "./redirects";
import { pathOf } from "./routes";

export { decodeEntities } from "../html";

export interface LinkCheckResult {
  pages: number;
  links: number;
  anchors: number;
  errors: string[];
  assets?: string[];
  indexed?: string[];
  scripts?: string[];
}

export interface LinkCheckOptions {
  planned?: readonly string[];
  ownHosts?: readonly string[];
  fragmentTargets?: boolean;
  shard?: { index: number; count: number };
  assets?: boolean;
  indexed?: boolean;
  scripts?: boolean;
}

const safeDecode = (value: string): string => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

function markupOnly(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
}

const attributePattern = /\s(href|src|srcset|id|name)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
const tagPattern = /<([a-z][a-z0-9-]*)\b[^>]*>/gi;

export interface PageScan {
  urls: string[];
  ids: Set<string>;
}

export function scanPage(html: string): PageScan {
  const urls: string[] = [];
  const ids = new Set<string>();
  for (const tag of markupOnly(html).matchAll(tagPattern)) {
    const element = tag[1]?.toLowerCase() ?? "";
    for (const attr of tag[0].matchAll(attributePattern)) {
      const name = attr[1]?.toLowerCase();
      const value = decodeEntities(attr[2] ?? attr[3] ?? "");
      if (name === "id") ids.add(value);
      else if (name === "name") {
        if (element === "a") ids.add(value);
      } else if (name === "srcset") {
        for (const candidate of value.split(",")) {
          const url = candidate.trim().split(/\s+/)[0];
          if (url) urls.push(url);
        }
      } else urls.push(value);
    }
  }
  return { urls, ids };
}

export function isOutside(url: string): boolean {
  return /^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("//");
}

export function ownPath(url: string, hosts: readonly string[]): string | undefined {
  const match = url.match(/^(?:https?:)?\/\/([^/?#]+)(.*)$/i);
  if (!match || !hosts.includes((match[1] ?? "").toLowerCase())) return undefined;
  const rest = match[2] ?? "";
  return rest.startsWith("/") ? rest : `/${rest}`;
}

export function pageUrl(dir: string, file: string): string {
  const rel = `/${relative(dir, file).split("\\").join("/")}`;
  return rel.endsWith("/index.html") ? rel.slice(0, -"index.html".length) : rel;
}

export async function htmlFiles(dir: string): Promise<string[]> {
  const out: string[] = [];
  const walk = async (at: string): Promise<void> => {
    for (const entry of await readdir(at, { withFileTypes: true })) {
      const path = join(at, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (entry.name.endsWith(".html")) out.push(path);
    }
  };
  await walk(dir);
  return out.sort();
}

export async function checkLinks(
  dir: string,
  options: LinkCheckOptions = {},
): Promise<LinkCheckResult> {
  const redirectsPath = join(dir, "_redirects");
  const redirectFor = redirectMatcher(
    existsSync(redirectsPath)
      ? parseRedirects(await readFile(redirectsPath, "utf8"))
      : new Map<string, RedirectRule>(),
  );
  const fragmentsPath = join(dir, "legacy-fragments.json");
  const fragments: FragmentMap = existsSync(fragmentsPath)
    ? JSON.parse(await readFile(fragmentsPath, "utf8"))
    : {};
  const planned = new Set(options.planned ?? []);
  const ownHosts: readonly string[] = options.ownHosts ?? siteHosts;

  const files = await htmlFiles(dir);

  const served = new Map<string, string | undefined>();
  const fileFor = (path: string): string | undefined => {
    if (!served.has(path)) served.set(path, findFile(path));
    return served.get(path);
  };
  const findFile = (path: string): string | undefined => {
    const rel = safeDecode(path).replace(/^\/+/, "");
    const at = join(dir, rel);
    if (!at.startsWith(dir)) return undefined;
    const candidates = path.endsWith("/")
      ? [join(at, "index.html")]
      : [at, join(at, "index.html"), `${at}.html`];
    for (const candidate of candidates) {
      if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
    }
    return undefined;
  };

  type Landing = { file?: string; path: string; redirected?: boolean } | { error: string };
  const land = (path: string): Landing => {
    const file = fileFor(path);
    if (file) {
      const slashed = !path.endsWith("/") && file.endsWith(join(safeDecode(path), "index.html"));
      return { file, path, ...(slashed ? { redirected: true } : {}) };
    }
    if (planned.has(pathOf(path))) return { path };
    const rule = redirectFor(path);
    if (!rule || isNotFoundRule(rule)) return { error: "no page, file or redirect" };
    if (isOutside(rule.to)) return { path: rule.to, redirected: true };
    const target = rule.to.split("#")[0]?.split("?")[0] ?? rule.to;
    const next = fileFor(target);
    if (next) return { file: next, path: target, redirected: true };
    if (planned.has(pathOf(target))) return { path: target, redirected: true };
    return { error: `redirects to ${rule.to}, which has no page` };
  };

  const errors: string[] = [];
  // Pages are read one at a time and not kept, since holding them filled a 6 GB heap. A waiting
  // check must be a copy, as a sliced string keeps the whole page alive.
  type Waiting = { error: string; id: string; slot: number };
  const waiting = new Map<string, Waiting[]>();
  const copy = (value: string) => Buffer.from(value).toString();
  const wait = (file: string, check: { error: string; id: string }) => {
    const own = { error: copy(check.error), id: copy(check.id), slot: errors.length };
    errors.push("");
    const list = waiting.get(file);
    if (list) list.push(own);
    else waiting.set(file, [own]);
  };

  const rooted = new Map<string, { pathname: string; hash: string }>();
  const resolve = (target: string, base: URL): { pathname: string; hash: string } => {
    if (!target.startsWith("/") || target.startsWith("//")) return new URL(target, base);
    let found = rooted.get(target);
    if (!found) {
      const { pathname, hash } = new URL(target, base);
      found = { pathname, hash };
      rooted.set(copy(target), found);
    }
    return found;
  };

  let links = 0;
  let anchors = 0;
  const { index = 0, count = 1 } = options.shard ?? {};
  const mine = files.slice(
    Math.floor((files.length * index) / count),
    Math.floor((files.length * (index + 1)) / count),
  );
  const assetNames = new Set<string>();
  const indexedPages: string[] = [];
  const scriptHashes = new Set<string>();
  const scans = inOrder(mine, 16, async (file) => {
    const html = await readFile(file, "utf8");
    return {
      scan: scanPage(html),
      names: options.assets ? pageAssetNames(html) : [],
      indexed: options.indexed === true && html.includes("data-pagefind-body"),
      scripts: options.scripts ? inlineScriptHashes(html) : [],
    };
  });
  for await (const [file, { scan, names, indexed, scripts }] of scans) {
    if (indexed) indexedPages.push(relative(dir, file));
    for (const hash of scripts) scriptHashes.add(hash);
    // Copied, since a name cut from the page keeps the whole page alive.
    for (const name of names) if (!assetNames.has(name)) assetNames.add(copy(name));
    const page = pageUrl(dir, file);
    const base = new URL(page, "https://site.invalid");
    const seen = new Set<string>();
    for (const raw of scan.urls) {
      const url = raw.trim();
      if (!url || seen.has(url)) continue;
      const own = ownPath(url, ownHosts);
      if (own === undefined && isOutside(url)) continue;
      seen.add(url);
      links++;
      const resolved = resolve(own ?? url, base);
      const fragment = safeDecode(resolved.hash.slice(1));
      const landing = url.startsWith("#") ? { file, path: page } : land(resolved.pathname);
      if ("error" in landing) {
        errors.push(`${page}: ${url}, ${landing.error}`);
        continue;
      }
      if (own === undefined && "redirected" in landing && landing.redirected) {
        errors.push(
          `${page}: ${url}, reaches ${landing.path} only through a redirect, link the page itself`,
        );
        continue;
      }
      if (!fragment || fragment === "top" || fragment.startsWith(":~:")) continue;
      anchors++;
      if (!landing.file) continue;
      const mapped =
        fragments[pathOf(landing.path)] ?? fragments[pathOf(unlocalizePath(landing.path))];
      if (mapped && (mapped[fragment] || mapped[fragmentKey(fragment)])) continue;
      if (!landing.file.endsWith(".html")) continue;
      const error = `${page}: ${url}, no #${fragment} on ${landing.path}`;
      if (landing.file === file) {
        if (!scan.ids.has(fragment)) errors.push(error);
      } else wait(landing.file, { error, id: fragment });
    }
  }
  for (const [mapPage, entries] of Object.entries(
    options.fragmentTargets === false || index !== count - 1 ? {} : fragments,
  )) {
    if (!fileFor(`${mapPage}/`)) {
      errors.push(`legacy-fragments.json: ${mapPage} is not a built page`);
      continue;
    }
    for (const [fragment, target] of Object.entries(entries)) {
      const hash = target.indexOf("#");
      const path = hash < 0 ? target : target.slice(0, hash);
      const id = hash < 0 ? "" : safeDecode(target.slice(hash + 1));
      const landing = land(path.endsWith("/") ? path : `${path}/`);
      if ("error" in landing) {
        errors.push(`legacy-fragments.json: ${mapPage}#${fragment} to ${target}, ${landing.error}`);
        continue;
      }
      if (id && landing.file) {
        wait(landing.file, {
          error: `legacy-fragments.json: ${mapPage}#${fragment} to ${target}, no #${id} there`,
          id,
        });
      }
    }
  }
  for (const [file, checks] of waiting) {
    const { ids } = scanPage(await readFile(file, "utf8"));
    for (const check of checks) if (!ids.has(check.id)) errors[check.slot] = check.error;
  }
  return {
    pages: mine.length,
    links,
    anchors,
    errors: errors.filter(Boolean),
    ...(options.assets ? { assets: [...assetNames] } : {}),
    ...(options.indexed ? { indexed: indexedPages } : {}),
    ...(options.scripts ? { scripts: [...scriptHashes] } : {}),
  };
}
