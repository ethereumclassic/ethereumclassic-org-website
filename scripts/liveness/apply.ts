// Writes the retired treatment for a project the policy retires (see
// history.ts), the way retired projects are already written: `lifecycle`
// retired with the day it went down or closed and a one-line note, and a
// `sources` line for the probe and one for the Wayback Machine evidence.
// The body is left alone and the note says only that the site is down or what
// it shows now, since readers have no use for our probe log (istora,
// 2026-12-31). The page stays for history. Only text edits, so the rest of the
// frontmatter keeps its layout.

import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { stringify } from "yaml";
import { blockCategories } from "../../src/schemas/project";
import type { HistoryEntry } from "./history";

/** Keys `lifecycle` goes before, in the order the project pages use. */
const after = new Set([
  "added",
  "reviewed",
  "latestRelease",
  "reports",
  ...blockCategories,
  "sources",
  "seeAlso",
  "relations",
]);

const scalar = (value: string) => stringify(value, { lineWidth: 0 }).trimEnd();

/** A value safe inside a `{url: …, title: …}` flow mapping. */
const flow = (value: string) =>
  /[,{}[\]#"']|: |:$|^[-?:!&*|>%@`\s]|\s$/.test(value) ? JSON.stringify(value) : value;

export interface Retirement {
  id: string;
  /** The listed URL the probe saw dead. */
  url: string;
  /** What the URL does now, a predicate, "does not resolve (NXDOMAIN)". */
  reason: string;
  date: string;
  /** The day it went down or closed, when earlier than `date`. */
  since?: string;
  /** Closed by its own notice or never worked, rather than down two months. */
  closed?: boolean;
  /** More source lines, such as the Wayback Machine query. */
  sources?: { url: string; title: string; date: string }[];
}

export function retireText(raw: string, r: Retirement): string {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) throw new Error(`${r.id}: no frontmatter`);
  const lines = (match[1] ?? "").split("\n");
  const host = new URL(r.url).hostname.replace(/^www\./, "");
  const since = r.since ?? r.date;
  const note = r.closed ? `${host} ${r.reason}` : "The site is down";
  const block = ["lifecycle:", "  status: retired", `  since: ${since}`, `  note: ${scalar(note)}`];
  const topKey = (line: string) => line.match(/^([A-Za-z][\w-]*):/)?.[1];
  // Drop an existing lifecycle block.
  const start = lines.findIndex((l) => topKey(l) === "lifecycle");
  if (start >= 0) {
    let end = start + 1;
    while (end < lines.length && /^\s/.test(lines[end] ?? "")) end++;
    lines.splice(start, end - start);
  }
  let at = lines.findIndex((l) => after.has(topKey(l) ?? ""));
  if (at < 0) at = lines.length;
  lines.splice(at, 0, ...block);
  const source = [
    { url: r.url, title: `Liveness probe of ${host}`, date: r.date },
    ...(r.sources ?? []),
  ]
    .map((s) => `  - {url: ${flow(s.url)}, title: ${flow(s.title)}, date: ${s.date}}`)
    .join("\n");
  const sources = lines.findIndex((l) => topKey(l) === "sources");
  if (sources >= 0) {
    let end = sources + 1;
    while (end < lines.length && /^\s/.test(lines[end] ?? "")) end++;
    lines.splice(end, 0, source);
  } else {
    const see = lines.findIndex((l) => topKey(l) === "seeAlso" || topKey(l) === "relations");
    lines.splice(see < 0 ? lines.length : see, 0, "sources:", source);
  }
  const body = raw.slice(match[0].length).trim();
  return `---\n${lines.join("\n")}\n---\n${body ? `\n${body}\n` : ""}`;
}

export async function retire(root: string, r: Retirement): Promise<void> {
  const file = join(root, "content/wiki/projects", r.id, "index.md");
  await writeFile(file, retireText(await readFile(file, "utf8"), r));
}

/**
 * The retirement the policy writes, with the evidence for the closure or
 * for the two months down.
 */
export function policyRetirement(
  p: { id: string; url: string; reason: string },
  decision: { kind: "closed" | "down"; since: string },
  entry: HistoryEntry | undefined,
  date: string,
): Retirement {
  const base = { id: p.id, url: p.url, reason: p.reason, date };
  if (decision.kind === "closed") return { ...base, closed: true };
  const wb = entry?.wayback;
  if (wb?.proven && wb.downSince === decision.since) {
    // The host the archive was asked about, the site when the subdomain had no captures.
    const host = new URL(wb.query).searchParams.get("url") ?? new URL(p.url).hostname;
    return {
      ...base,
      since: decision.since,
      sources: [{ url: wb.query, title: `Wayback Machine captures of ${host}`, date }],
    };
  }
  return { ...base, since: decision.since };
}
