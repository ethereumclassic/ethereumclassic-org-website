import { existsSync } from "node:fs";
import { readdir, readFile, rm, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import type { ContentIndex } from "../graph/index-scan";
import { unlocalizePath } from "../i18n/paths";
import { mapLimit } from "../loaders/concurrency";
import { contentRoutes, machineRoutes, pageRoutes, plannedRoutes } from "./routes";

export async function builtPages(dir: string): Promise<Set<string>> {
  const out = new Set<string>();
  const walk = async (at: string): Promise<void> => {
    for (const entry of await readdir(at, { withFileTypes: true })) {
      const path = join(at, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (entry.name.endsWith(".html")) {
        const rel = `/${relative(dir, path).split("\\").join("/")}`;
        if (rel.endsWith("/index.html")) out.add(rel.slice(0, -"/index.html".length) || "/");
        else {
          out.add(rel);
          out.add(rel.slice(0, -".html".length));
        }
      }
    }
  };
  await walk(dir);
  return out;
}

async function filesIn(dir: string, test: (name: string) => boolean): Promise<string[]> {
  const out: string[] = [];
  const walk = async (at: string): Promise<void> => {
    for (const entry of await readdir(at, { withFileTypes: true })) {
      const path = join(at, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (test(entry.name)) out.push(path);
    }
  };
  await walk(dir);
  return out;
}

const textFile = /\.(html|css|js|mjs|json|xml|txt|svg|webmanifest)$|^_(redirects|headers)$/;

export interface AssetPrune {
  removed: { file: string; bytes: number }[];
  files: number;
  bytes: number;
}

export function pageAssetNames(html: string): string[] {
  return [...html.matchAll(/_astro\/([\w.~-]+\.[a-z0-9]{2,5})/gi)].map((m) => m[1] ?? "");
}

export async function pruneAssets(dir: string, pageAssets?: Iterable<string>): Promise<AssetPrune> {
  const assets = join(dir, "_astro");
  if (!existsSync(assets)) return { removed: [], files: 0, bytes: 0 };
  const named = new Set<string>(pageAssets);
  const skipPages = pageAssets !== undefined;
  // Pages name assets only by /_astro/ address, but styles and scripts import each other by bare
  // name, so those are searched for any.
  const texts = await filesIn(
    dir,
    (name) => textFile.test(name) && !(skipPages && name.endsWith(".html")),
  );
  await mapLimit(texts, 16, async (path) => {
    const text = await readFile(path, "utf8");
    if (path.endsWith(".html")) {
      for (const name of pageAssetNames(text)) named.add(name);
    } else {
      for (const m of text.matchAll(/[\w.~-]+\.[a-z0-9]{2,5}/gi)) named.add(m[0]);
    }
  });
  const removed: { file: string; bytes: number }[] = [];
  let files = 0;
  let bytes = 0;
  for (const entry of await readdir(assets, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const path = join(assets, entry.name);
    const size = (await stat(path)).size;
    if (named.has(entry.name)) {
      files++;
      bytes += size;
    } else {
      await rm(path);
      removed.push({ file: `_astro/${entry.name}`, bytes: size });
    }
  }
  return { removed: removed.sort((a, b) => b.bytes - a.bytes), files, bytes };
}

export interface DistCheckResult {
  errors: string[];
  warnings: string[];
  pages: number;
}

export async function checkDist(dir: string, index: ContentIndex): Promise<DistCheckResult> {
  const built = await builtPages(dir);
  const content = contentRoutes(index);
  const errors: string[] = [];
  const warnings: string[] = [];
  const exists = (route: string) =>
    built.has(route) || (route !== "/" && existsSync(join(dir, route)));
  for (const route of [...pageRoutes, ...machineRoutes, ...content]) {
    if (!exists(route)) errors.push(`${route}: listed in src/legacy/routes.ts, missing from dist/`);
  }
  for (const route of plannedRoutes) {
    if (!exists(route)) warnings.push(`${route}: planned, not built yet`);
  }
  const known = new Set([...pageRoutes, ...content]);
  for (const page of built) {
    const path = unlocalizePath(page) || "/";
    if (!known.has(path)) {
      errors.push(`${page}: built, but src/legacy/routes.ts does not list it`);
    }
  }
  return { errors, warnings, pages: [...built].filter((p) => !p.endsWith(".html")).length };
}
