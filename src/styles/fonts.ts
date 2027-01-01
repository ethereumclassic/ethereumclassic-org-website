import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

export interface FontVariant {
  src: [string, ...string[]];
  weight: string;
  style: "normal" | "italic";
  unicodeRange?: [string, ...string[]];
}

const require = createRequire(import.meta.url);

function rangeOf(entry: string): [number, number] {
  const [a = "", b] = entry.replace(/^U\+/i, "").split("-");
  const start = Number.parseInt(a.replace(/\?/g, "0"), 16);
  const end = b ? Number.parseInt(b, 16) : Number.parseInt(a.replace(/\?/g, "f"), 16);
  return [start, end];
}

function subsetOf(woff2: string): string {
  const name = woff2.replace(/^.*\//, "").replace(/\.woff2$/, "");
  const parts = name.split("-");
  const head = parts.slice(0, -2);
  for (const known of knownSubsets) {
    const tail = known.split("-");
    if (head.slice(-tail.length).join("-") === known) return known;
  }
  return head.at(-1) ?? "";
}

const knownSubsets = [
  "cyrillic-ext",
  "greek-ext",
  "latin-ext",
  "arabic",
  "cyrillic",
  "devanagari",
  "greek",
  "hebrew",
  "latin",
  "math",
  "symbols",
  "thai",
  "vietnamese",
];

export function textOf(files: string[], folders: string[] = [], locale = "ja"): string {
  const parts = files.filter((f) => existsSync(f)).map((f) => readFileSync(f, "utf8"));
  const walk = (dir: string) => {
    if (!existsSync(dir)) return;
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (name === `index.${locale}.md`) parts.push(readFileSync(path, "utf8"));
    }
  };
  for (const folder of folders) walk(folder);
  return parts.join("\n");
}

/**
 * from keeps code points at or above it, chars keeps only slices holding those characters (Astro
 * inlines one @font-face per slice). With no match the first slice stays so the build passes.
 */
export function fontsourceVariants(
  stylesheet: string,
  { from, chars, subsets }: { from?: number; chars?: string; subsets?: readonly string[] } = {},
): [FontVariant, ...FontVariant[]] {
  const points = chars
    ? [...new Set([...chars].map((c) => c.codePointAt(0) ?? 0))].filter((c) => c >= (from ?? 0))
    : undefined;
  const file = require.resolve(stylesheet);
  const css = readFileSync(file, "utf8");
  const variants: FontVariant[] = [];
  let spare: FontVariant | undefined;
  for (const [, block = ""] of css.matchAll(/@font-face\s*\{([^}]*)\}/g)) {
    const woff2 = block.match(/url\((\.\/files\/[^)]+\.woff2)\)/)?.[1];
    if (!woff2) continue;
    if (subsets && !subsets.includes(subsetOf(woff2))) continue;
    const weight = block.match(/font-weight:\s*([^;]+);/)?.[1]?.trim() ?? "400";
    const style = block.match(/font-style:\s*(\w+);/)?.[1] === "italic" ? "italic" : "normal";
    const range = block.match(/unicode-range:\s*([^;]+);/)?.[1];
    const entries = range
      ?.split(",")
      .map((r) => r.trim())
      .filter((r) => from === undefined || rangeOf(r)[0] >= from);
    if (from !== undefined && !entries?.length) continue;
    const variant: FontVariant = {
      src: [join(dirname(file), woff2)],
      weight,
      style,
      ...(entries?.length ? { unicodeRange: entries as [string, ...string[]] } : {}),
    };
    if (points) {
      spare ??= variant;
      const spans = (entries ?? []).map(rangeOf);
      if (!points.some((c) => spans.some(([a, b]) => c >= a && c <= b))) continue;
    }
    variants.push(variant);
  }
  if (!variants.length && spare) variants.push(spare);
  const [first, ...rest] = variants;
  if (!first) throw new Error(`${stylesheet} has no woff2 @font-face`);
  return [first, ...rest];
}

export const bodyFace = {
  cssVariable: "--font-red-hat-text",
  stylesheet: "@fontsource-variable/red-hat-text/index.css",
} as const;

/**
 * The local provider keeps no subset names, so the Font component's preload filter cannot pick the
 * Latin file.
 */
export function latinVariant(stylesheet: string): number {
  let at = latinVariants.get(stylesheet);
  if (at === undefined) {
    at = fontsourceVariants(stylesheet).findIndex(
      (variant) => variant.style === "normal" && subsetOf(variant.src[0]) === "latin",
    );
    latinVariants.set(stylesheet, at);
  }
  return at;
}

const latinVariants = new Map<string, number>();
