// Archive records for retired projects. A retired project's page links its
// archived homepage from content/data/archive/, so each one gets a record
// for its homepage with the Wayback capture closest to the day it stopped.
// A record the link jobs already hold keeps its snapshot, and a manual
// record is never touched. Where the probe saw the site dead (no name, no
// answer, an error status) the record is marked dead, where it serves
// something else now (a redirect, a parked page) rotted, so the build swaps
// the link for the snapshot either way.

import { join } from "node:path";
import { archiveKey, readArchive } from "../../src/links/archive";
import { cdxQuery, parseCdx } from "../links/cdx";
import { Polite } from "../links/lib/http";
import { plain, putRecord } from "../links/lib/records";
import type { Probe } from "./types";

export interface RetiredLink {
  id: string;
  url: string;
  since?: string;
  probe?: Probe;
}

function statusOf(probe: Probe | undefined): "dead" | "rotted" | undefined {
  const page = probe?.root ?? probe?.page;
  if (!page) return undefined;
  if (page.dns && page.dns !== "ok") return "dead";
  if (page.error || (page.status && page.status >= 400)) return "dead";
  return "rotted";
}

export async function archiveRetired(
  root: string,
  links: readonly RetiredLink[],
  options: { today: string; log?: (line: string) => void },
): Promise<{ written: number; found: number; none: number }> {
  const contentRoot = join(root, "content");
  const records = await readArchive(contentRoot);
  const http = new Polite({ gapMs: 1500, retries: 3, timeoutMs: 60_000 });
  let written = 0;
  let found = 0;
  let none = 0;
  for (const link of links) {
    const key = archiveKey(link.url);
    const current = records.get(key);
    // A pinned record carries the capture a review chose, or none on purpose.
    if (current?.origin === "manual" || current?.pinned) continue;
    let capture = current?.snapshot
      ? { snapshot: current.snapshot, snapshotAt: current.snapshotAt }
      : undefined;
    // Without a date the closest capture is today's, often the parked page itself.
    if (!capture && link.since) {
      try {
        const res = await http.get(cdxQuery(link.url, link.since, options.today));
        capture = res.ok ? parseCdx(await res.text()) : undefined;
      } catch (error) {
        options.log?.(`archive: ${link.id} ${link.url} failed, ${(error as Error).message}`);
      }
    }
    if (capture) found++;
    else none++;
    const status = statusOf(link.probe);
    const next = {
      ...(current ? plain(current) : { url: key, origin: "auto" as const }),
      ...(status && (!current || current.status === "unknown")
        ? { status, since: options.today }
        : {}),
      ...(capture ?? {}),
    };
    if (JSON.stringify(next) === JSON.stringify(current ? plain(current) : undefined)) continue;
    if (await putRecord(contentRoot, records, next as never)) written++;
    options.log?.(`archive: ${link.id} ${capture?.snapshot ?? "no capture"}`);
  }
  return { written, found, none };
}
