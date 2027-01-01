// A record's file name is the first 16 hex digits of the SHA-256 of the URL without its #fragment,
// in a shard folder named by the first two.

import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { parse, stringify } from "yaml";
import { listDataFiles } from "../loaders/folder";
import { type archiveObject, archiveSchema } from "../schemas/records";
import { siteHosts } from "../site";
import { repoUrl } from "./repo";

export type ArchiveRecord = ReturnType<typeof archiveObject.parse>;
export type ArchiveStatus = ArchiveRecord["status"];

export const archiveDir = "data/archive";

export function archiveKey(url: string): string {
  const hash = url.indexOf("#");
  return hash === -1 ? url : url.slice(0, hash);
}

export function archiveId(url: string): string {
  return createHash("sha256").update(archiveKey(url)).digest("hex").slice(0, 16);
}

export function archiveFile(contentRoot: string, url: string): string {
  const id = archiveId(url);
  return join(contentRoot, archiveDir, id.slice(0, 2), `${id}.yaml`);
}

export const recordKeys = [
  "url",
  "citedAt",
  "status",
  "since",
  "snapshot",
  "snapshotAt",
  "pinned",
  "origin",
] as const;

export function recordYaml(record: Record<string, unknown>): string {
  const parsed = archiveSchema.safeParse(record);
  if (!parsed.success) {
    throw new Error(`${String(record.url)}: ${parsed.error.issues[0]?.message ?? "invalid"}`);
  }
  const ordered: Record<string, unknown> = {};
  for (const key of recordKeys) {
    const value = record[key];
    if (value !== undefined && value !== null && value !== "") ordered[key] = value;
  }
  return stringify(ordered, { lineWidth: 0 });
}

export interface LoadedRecord extends ArchiveRecord {
  file: string;
}

export async function readArchive(contentRoot: string): Promise<Map<string, LoadedRecord>> {
  const dir = join(contentRoot, archiveDir);
  const out = new Map<string, LoadedRecord>();
  for (const { path } of await listDataFiles(dir, [".yaml", ".yml"])) {
    const parsed = archiveSchema.safeParse(parse(await readFile(path, "utf8")));
    if (!parsed.success) throw new Error(`${path}: ${parsed.error.issues[0]?.message}`);
    out.set(archiveKey(parsed.data.url), {
      ...parsed.data,
      file: path.slice(contentRoot.length + 1),
    });
  }
  return out;
}

export const unrecordedHosts = [
  ...siteHosts,
  "web.archive.org",
  "archive.org",
  "archive.today",
  "archive.ph",
  "localhost",
  "127.0.0.1",
  "example.com",
  "example.org",
];

export function recordableUrl(href: string): string | undefined {
  if (!/^https?:\/\//i.test(href)) return undefined;
  let parsed: URL;
  try {
    parsed = new URL(href);
  } catch {
    return undefined;
  }
  const host = parsed.hostname.toLowerCase();
  if (unrecordedHosts.some((h) => host === h || host.endsWith(`.${h}`))) return undefined;
  // Every page has an edit and a report link to the site's own repo.
  if (`${parsed.origin}${parsed.pathname}/`.startsWith(`${repoUrl}/`)) return undefined;
  return archiveKey(href);
}

export function marksDead(record: ArchiveRecord): boolean {
  return (record.status === "dead" || record.status === "rotted") && !record.snapshot;
}

export function swapsToSnapshot(record: ArchiveRecord): boolean {
  return (record.status === "dead" || record.status === "rotted") && Boolean(record.snapshot);
}

export function snapshotDate(snapshot: string): string | undefined {
  const m = snapshot.match(/\/web\/(\d{4})(\d{2})(\d{2})\d*(?:[a-z]{2}_)?\//);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : undefined;
}

let loaded: { root: string; records: Promise<Map<string, LoadedRecord>> } | undefined;

export async function snapshotOf(contentRoot: string, url: string): Promise<string | undefined> {
  if (loaded?.root !== contentRoot)
    loaded = { root: contentRoot, records: readArchive(contentRoot) };
  return (await loaded.records).get(archiveKey(url))?.snapshot;
}
