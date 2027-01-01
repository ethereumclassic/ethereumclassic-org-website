// Archive links are applied as each page renders, so pages skipped by the incremental build keep
// theirs. The records' digest is in every page's cache key so a record change re-renders.

import { contentRoot } from "../content-root";
import { stableHash } from "../graph/hash";
import { ui } from "../i18n/ui";
import { type LoadedRecord, readArchive } from "./archive";
import { rewriteHtml } from "./rewrite";

let records: Promise<Map<string, LoadedRecord>> | undefined;
let digest: Promise<string> | undefined;

export function archiveRecords(): Promise<Map<string, LoadedRecord>> {
  records ??= readArchive(contentRoot());
  return records;
}

export function archiveDigest(): Promise<string> {
  digest ??= archiveRecords().then((all) =>
    stableHash([...all].sort(([a], [b]) => a.localeCompare(b))),
  );
  return digest;
}

export async function withArchiveLinks(html: string): Promise<string> {
  const all = await archiveRecords();
  const lang = html.match(/<html\b[^>]*\slang="([^"]+)"/i)?.[1] ?? "en";
  return rewriteHtml(html, (url) => all.get(url), ui(lang)).html;
}
