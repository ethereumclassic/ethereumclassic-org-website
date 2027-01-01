// Astro's content cache does not see changes to loaders, schemas or directive code, so each digest
// includes this hash. Split in three so an edit only re-renders what it can affect.

import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";

export const entryEntries = ["src/content.config.ts"] as const;

export const renderEntries = [
  "src/markdown/heading-outline.ts",
  "src/markdown/heading-anchors.ts",
  "src/markdown/flags.ts",
  "src/markdown/figures.ts",
] as const;

export const directiveEntries = ["src/markdown/directives.ts"] as const;

/**
 * Hashed without following imports. The directive files are here because they also read bodies
 * without a directive.
 */
export const fingerprintFiles = [
  "astro.config.ts",
  "src/markdown/directives.ts",
  "src/markdown/directive-inputs.ts",
] as const;

export const fingerprintPackages = [
  "astro",
  "satteri",
  "@astrojs/markdown-satteri",
  "react",
  "react-dom",
  "yaml",
] as const;

const specifiers =
  /(?:\bfrom\s*|\bimport\s*\(\s*|^\s*import\s+)["'](\.{1,2}\/[^"'?#]+)(?:[?#][^"']*)?["']/gm;

const extensions = [".ts", ".tsx", ".js", ".mjs", ".json", ".astro"];

function resolveImport(from: string, specifier: string): string | undefined {
  const base = join(dirname(from), specifier);
  const candidates = [
    base,
    ...extensions.map((ext) => `${base}${ext}`),
    ...extensions.map((ext) => join(base, `index${ext}`)),
  ];
  return candidates.find((path) => existsSync(path) && statSync(path).isFile());
}

export function fingerprintSources(root: string, entries: readonly string[]): string[] {
  const seen = new Set<string>();
  const queue = entries.map((entry) => join(root, entry)).filter((f) => existsSync(f));
  while (queue.length > 0) {
    const file = queue.pop() as string;
    if (seen.has(file)) continue;
    seen.add(file);
    if (!/\.(ts|tsx|js|mjs|astro)$/.test(file)) continue;
    for (const match of readFileSync(file, "utf8").matchAll(specifiers)) {
      const target = resolveImport(file, match[1] ?? "");
      if (target && !seen.has(target)) queue.push(target);
    }
  }
  return [...seen].map((file) => relative(root, file)).sort();
}

function packageVersion(root: string, name: string): string {
  try {
    const raw = readFileSync(join(root, "node_modules", name, "package.json"), "utf8");
    return String((JSON.parse(raw) as { version?: unknown }).version ?? "unknown");
  } catch {
    return "missing";
  }
}

export interface CodeFingerprints {
  entry: string;
  render: string;
  directives: string;
}

function readFingerprints(root: string): CodeFingerprints {
  const shared = createHash("sha256");
  for (const name of fingerprintPackages) {
    shared.update(`${name}@${packageVersion(root, name)}\0`);
  }
  const files = fingerprintFiles.filter((f) => existsSync(join(root, f)));
  const of = (entries: readonly string[]) => {
    const hash = shared.copy();
    for (const file of [...files, ...fingerprintSources(root, entries)]) {
      hash.update(file);
      hash.update("\0");
      hash.update(readFileSync(join(root, file)));
      hash.update("\0");
    }
    return hash.digest("hex");
  };
  return {
    entry: of(entryEntries),
    render: of(renderEntries),
    directives: of([...renderEntries, ...directiveEntries]),
  };
}

let last: { root: string; at: number; value: CodeFingerprints } | undefined;

export function codeFingerprints(root: string = process.cwd()): CodeFingerprints {
  if (last?.root !== root || Date.now() - last.at > 1000) {
    last = { root, value: readFingerprints(root), at: Date.now() };
  }
  return last.value;
}
