import type { ArchiveRecord } from "../../src/links/archive";
import { type Polite, RateLimited } from "./lib/http";
import { plain, putRecord, type Records } from "./lib/records";
import { daysBetween, type LinkState } from "./lib/state";

export const cdxEndpoint = "https://web.archive.org/cdx/search/cdx";
const retryAfterDays = 30;

export function cdxQuery(url: string, citedAt: string | undefined, today: string): string {
  const closest = (citedAt ?? today).replace(/-/g, "");
  const params = new URLSearchParams({
    url,
    output: "json",
    fl: "timestamp,original",
    filter: "statuscode:200",
    closest,
    sort: "closest",
    limit: "1",
  });
  return `${cdxEndpoint}?${params}`;
}

export interface Capture {
  snapshot: string;
  snapshotAt: string;
}

export function parseCdx(body: string): Capture | undefined {
  let rows: unknown;
  try {
    rows = JSON.parse(body || "[]");
  } catch {
    throw new Error("CDX answered something that is not JSON");
  }
  if (!Array.isArray(rows) || rows.length < 2) return undefined;
  const [timestamp, original] = rows[1] as [string, string];
  if (!/^\d{14}$/.test(timestamp) || !original) return undefined;
  return {
    snapshot: `https://web.archive.org/web/${timestamp}/${original}`,
    snapshotAt: `${timestamp.slice(0, 4)}-${timestamp.slice(4, 6)}-${timestamp.slice(6, 8)}`,
  };
}

const priority = (r: ArchiveRecord) => (r.status === "dead" || r.status === "rotted" ? 0 : 1);

export function cdxCandidates(records: Records, state: LinkState, today: string): ArchiveRecord[] {
  return [...records.values()]
    .filter((r) => r.origin === "auto" && !r.snapshot && !r.pinned)
    .filter((r) => {
      const last = state.cdx[r.url];
      return !last || daysBetween(last, today) >= retryAfterDays;
    })
    .sort(
      (a, b) =>
        priority(a) - priority(b) ||
        (a.citedAt ?? "9999").localeCompare(b.citedAt ?? "9999") ||
        a.url.localeCompare(b.url),
    );
}

export interface CdxResult {
  asked: number;
  found: number;
  none: number;
  failed: number;
  stopped?: string;
}

export async function lookupSnapshots(options: {
  contentRoot: string;
  records: Records;
  state: LinkState;
  /** One client per lane. Three lanes drew 429s from the Wayback Machine, so runs use one. */
  http: Polite | Polite[];
  today: string;
  limit: number;
  dryRun?: boolean;
  log?: (line: string) => void;
  progress?: () => Promise<void>;
}): Promise<CdxResult> {
  const { records, state, today } = options;
  const clients = Array.isArray(options.http) ? options.http : [options.http];
  const result: CdxResult = { asked: 0, found: 0, none: 0, failed: 0 };
  const queue = cdxCandidates(records, state, today).slice(0, options.limit);
  const lane = async (http: Polite) => {
    for (let record = queue.shift(); record && !result.stopped; record = queue.shift()) {
      result.asked++;
      try {
        const response = await http.get(cdxQuery(record.url, record.citedAt, today));
        if (response.status === 403) await response.body?.cancel().catch(() => undefined);
        else if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const capture = response.ok ? parseCdx(await response.text()) : undefined;
        if (capture) {
          const current = records.get(record.url);
          if (current) {
            await putRecord(
              options.contentRoot,
              records,
              { ...plain(current), ...capture },
              { dryRun: options.dryRun },
            );
          }
          delete state.cdx[record.url];
          result.found++;
        } else {
          state.cdx[record.url] = today;
          result.none++;
        }
      } catch (error) {
        if (error instanceof RateLimited) {
          result.stopped = error.message;
          return;
        }
        result.failed++;
        options.log?.(`cdx: ${record.url} failed, ${(error as Error).message}`);
      }
      if (result.asked % 50 === 0) {
        options.log?.(`cdx: ${result.asked} asked, ${result.found} captures found`);
        await options.progress?.();
      }
    }
  };
  await Promise.all(clients.map(lane));
  options.log?.(
    `cdx: ${result.asked} asked, ${result.found} captures, ${result.none} with none, ${result.failed} failed${result.stopped ? `, stopped: ${result.stopped}` : ""}`,
  );
  return result;
}
