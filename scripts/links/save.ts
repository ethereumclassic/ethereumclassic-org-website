import type { ArchiveRecord } from "../../src/links/archive";
import { type Polite, RateLimited } from "./lib/http";
import type { Records } from "./lib/records";
import { daysBetween, type LinkState } from "./lib/state";

export const skippedHosts = [
  "x.com",
  "twitter.com",
  "facebook.com",
  "instagram.com",
  "linkedin.com",
  "t.me",
  "discord.gg",
  "discord.com",
  "tiktok.com",
  "web.telegram.org",
];

const resubmitAfterDays = 60;

export interface SpnConfig {
  cap: number;
  accessKey?: string;
  secretKey?: string;
}

export function spnConfig(env: NodeJS.ProcessEnv = process.env): SpnConfig {
  const accessKey = env.ARCHIVE_ORG_ACCESS_KEY || undefined;
  const secretKey = env.ARCHIVE_ORG_SECRET_KEY || undefined;
  const keyed = Boolean(accessKey && secretKey);
  const cap = env.LINKS_SPN_DAILY_CAP ? Number(env.LINKS_SPN_DAILY_CAP) : keyed ? 200 : 10;
  if (!Number.isInteger(cap) || cap < 0) throw new Error("LINKS_SPN_DAILY_CAP is a whole number");
  return keyed ? { cap, accessKey, secretKey } : { cap };
}

export function skippedHost(url: string): boolean {
  const host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  return skippedHosts.some((h) => host === h || host.endsWith(`.${h}`));
}

export function saveCandidates(records: Records, state: LinkState, today: string): ArchiveRecord[] {
  return [...records.values()]
    .filter((r) => r.origin === "auto" && !r.snapshot)
    .filter((r) => r.status === "alive" || r.status === "unknown")
    .filter((r) => !skippedHost(r.url))
    .filter((r) => {
      const last = state.spn.submitted[r.url];
      return !last || daysBetween(last, today) >= resubmitAfterDays;
    })
    .sort(
      (a, b) =>
        (a.citedAt ?? "9999").localeCompare(b.citedAt ?? "9999") || a.url.localeCompare(b.url),
    );
}

export interface SaveResult {
  sent: number;
  failed: number;
  stopped?: string;
}

async function submit(http: Polite, url: string, config: SpnConfig): Promise<Response> {
  if (config.accessKey && config.secretKey) {
    return http.get("https://web.archive.org/save", {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `LOW ${config.accessKey}:${config.secretKey}`,
        "content-type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ url, if_not_archived_within: "30d" }).toString(),
    });
  }
  return http.get(`https://web.archive.org/save/${url}`, { redirect: "manual" });
}

export async function savePages(options: {
  records: Records;
  state: LinkState;
  http: Polite;
  today: string;
  now?: Date;
  config: SpnConfig;
  dryRun?: boolean;
  log?: (line: string) => void;
}): Promise<SaveResult> {
  const { state, today, config } = options;
  const now = options.now ?? new Date();
  const result: SaveResult = { sent: 0, failed: 0 };
  if (state.spn.notBefore && Date.parse(state.spn.notBefore) > now.getTime()) {
    result.stopped = `backing off until ${state.spn.notBefore}`;
    options.log?.(`save: ${result.stopped}`);
    return result;
  }
  if (state.spn.day !== today) {
    state.spn.day = today;
    state.spn.count = 0;
  }
  const room = Math.max(0, config.cap - state.spn.count);
  for (const record of saveCandidates(options.records, state, today).slice(0, room)) {
    if (options.dryRun) {
      options.log?.(`save: would send ${record.url}`);
      result.sent++;
      continue;
    }
    try {
      const response = await submit(options.http, record.url, config);
      await response.body?.cancel().catch(() => undefined);
      if (response.status >= 400) throw new Error(`HTTP ${response.status}`);
      state.spn.submitted[record.url] = today;
      state.spn.count++;
      result.sent++;
    } catch (error) {
      if (error instanceof RateLimited) {
        state.spn.strikes++;
        const hours = 24 * 2 ** Math.min(state.spn.strikes - 1, 4);
        state.spn.notBefore = new Date(now.getTime() + hours * 3_600_000).toISOString();
        result.stopped = `429 from Save Page Now, next try after ${state.spn.notBefore}`;
        break;
      }
      state.spn.submitted[record.url] = today;
      result.failed++;
      options.log?.(`save: ${record.url} failed, ${(error as Error).message}`);
    }
  }
  if (!result.stopped) state.spn.strikes = 0;
  options.log?.(
    `save: ${result.sent} sent, ${result.failed} failed, ${state.spn.count} of ${config.cap} today${result.stopped ? `, ${result.stopped}` : ""}`,
  );
  return result;
}
