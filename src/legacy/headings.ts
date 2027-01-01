import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { ContentIndex } from "../graph/index-scan";
import { splitFrontmatter } from "../loaders/frontmatter";
import {
  bodyHeadings,
  headingIds,
  hubSectionTitles,
  markdownBody,
  sectionIds,
} from "../markdown/heading-ids";
import { repeatsTitle } from "../markdown/heading-outline";
import { entityRoute, recordRoute } from "./routes";

export { headingIds, headingTexts, hubSectionTitles, sectionIds } from "../markdown/heading-ids";

export function drawnBody(text: string, file: string): string {
  const body = markdownBody(text);
  const first = bodyHeadings(body)[0];
  const { title } = splitFrontmatter(text, file).data;
  if (first?.depth !== 1 || typeof title !== "string" || !repeatsTitle(first.text, title))
    return body;
  return body
    .split("\n")
    .filter((_, line) => line !== first.line)
    .join("\n");
}

export function pageHeadingIds(root: string, index: ContentIndex): Map<string, Set<string>> {
  const out = new Map<string, Set<string>>();
  const add = (route: string | undefined, file: string, titles: readonly string[] = []) => {
    const abs = join(root, file);
    if (!route || !file.endsWith(".md") || !existsSync(abs)) return;
    const body = drawnBody(readFileSync(abs, "utf8"), file);
    out.set(route, new Set([...headingIds(bodyHeadings(body)), ...sectionIds(body, titles)]));
  };
  for (const entry of index.entries.values())
    add(entityRoute(entry.id), entry.file, hubSectionTitles(entry.hub?.sections));
  for (const record of index.records.values())
    add(recordRoute(record.kind, record.id), record.file);
  return out;
}
