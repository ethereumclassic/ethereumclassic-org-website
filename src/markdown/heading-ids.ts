import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { ContentIndex } from "../graph/index-scan";

export function headingSlug(heading: string, trim = true): string {
  return (trim ? heading.trim() : heading)
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "")
    .replace(/ /g, "-");
}

export const markdownBody = (text: string): string =>
  text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");

export interface BodyHeading {
  depth: number;
  text: string;
  id?: string;
  line: number;
}

const explicitId = /\s*\{#([A-Za-z0-9][A-Za-z0-9_-]*)\}\s*$/;

/**
 * Must match what the renderer slugs, including smart dashes and the space around a removed image.
 * `legacy` matches the old site's lodash-kebab input.
 */
export function bodyHeadings(markdown: string, { legacy = false } = {}): BodyHeading[] {
  const out: BodyHeading[] = [];
  let fence: string | undefined;
  markdown.split("\n").forEach((line, i) => {
    const marker = line.match(/^\s{0,3}(`{3,}|~{3,})/)?.[1];
    if (marker) {
      if (!fence) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) fence = undefined;
      return;
    }
    if (fence) return;
    const match = line.match(/^\s{0,3}(#{1,6})\s+(.*?)(?:\s+#+\s*)?$/);
    if (!match) return;
    const depth = (match[1] ?? "#").length;
    const id = (match[2] ?? "").match(explicitId)?.[1];
    const raw = (match[2] ?? "").replace(explicitId, "");
    const heading = (text: string) => {
      out.push({ depth, text, line: i, ...(id ? { id } : {}) });
    };
    if (legacy) {
      heading(
        raw
          .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
          .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
          .replace(/<[^>]+>/g, "")
          .replace(/[*_`]/g, "")
          .trim(),
      );
      return;
    }
    heading(
      raw
        .trim()
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, "")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(
          /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]/g,
          (_w, target: string, text?: string) => text ?? target,
        )
        .replace(/<[^>]+>/g, "")
        .replace(/[*_]/g, "")
        .split(/(`+[^`]*?`+)/)
        .map((part, n) =>
          n % 2 === 1
            ? part.replace(/`/g, "")
            : part.replace(/---/g, "\u2014").replace(/--/g, "\u2013"),
        )
        .join(""),
    );
  });
  return out;
}

export function headingTexts(markdown: string, options: { legacy?: boolean } = {}): string[] {
  return bodyHeadings(markdown, options).map((h) => h.text);
}

export function headingIds(
  headings: readonly (string | Pick<BodyHeading, "text" | "id">)[],
): string[] {
  const seen = new Map<string, number>();
  return headings.map((heading) => {
    if (typeof heading !== "string" && heading.id) return heading.id;
    const base = headingSlug(typeof heading === "string" ? heading : heading.text, false);
    let id = base;
    let n = seen.get(base) ?? 0;
    while (seen.has(id)) id = `${base}-${++n}`;
    seen.set(base, n);
    seen.set(id, 0);
    return id;
  });
}

export function sectionIds(body: string, titles: readonly string[]): string[] {
  const headings = bodyHeadings(body);
  return headingIds([...headings, ...titles.map((t) => t.trim())]).slice(headings.length);
}

export function bodyOf(file: string): string | undefined {
  const abs = resolve(file);
  if (!existsSync(abs)) return undefined;
  return markdownBody(readFileSync(abs, "utf8"));
}

export function englishSectionIds(
  index: ContentIndex,
  id: string,
  kept: readonly number[],
): string[] | undefined {
  const entry = index.entries.get(id);
  if (!entry?.hub) return undefined;
  const body = bodyOf(entry.file);
  if (body === undefined) return undefined;
  const titles = kept.map((i) => {
    const section = entry.hub?.sections[i] as { title?: unknown } | undefined;
    return typeof section?.title === "string" ? section.title : "";
  });
  return sectionIds(body, titles);
}

export function hubSectionTitles(sections: readonly unknown[] | undefined): string[] {
  return (sections ?? [])
    .map((s) => (s && typeof s === "object" ? (s as { title?: unknown }).title : undefined))
    .filter((t): t is string => typeof t === "string" && t.trim() !== "");
}
