// Answers 503 without the secret so an unconfigured deploy exposes nothing. The Netlify token
// stays in Netlify and callers hold only the narrow secret.

import { timingSafeEqual } from "node:crypto";
import { isDay } from "../lib/utc-day";
import type { DayAnalytics } from "./analytics";
import { type ListStore, notFoundCounts } from "./not-found";

export interface ExportOptions {
  secret?: string;
  store: ListStore;
  analytics?: (day: string) => Promise<DayAnalytics>;
  now?: () => Date;
}

export interface ExportDoc {
  date: string;
  pageViews?: number;
  visitors?: number;
  topPages: { path: string; count: number }[];
  topReferrers: { referrer: string; count: number }[];
  topMissing: { path: string; count: number }[];
  topCountries?: { country: string; count: number }[];
  bandwidth?: number;
  analytics: "ok" | "partial" | "unavailable";
  errors: string[];
}

const json = (status: number, body: unknown) =>
  new Response(`${JSON.stringify(body)}\n`, {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

function sameSecret(given: string, expected: string): boolean {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function handleExport(request: Request, options: ExportOptions): Promise<Response> {
  if (!options.secret) return json(503, { error: "the export is not configured" });
  const given = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1] ?? "";
  if (!sameSecret(given, options.secret)) return json(401, { error: "unauthorised" });
  const now = options.now?.() ?? new Date();
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const day = new URL(request.url).searchParams.get("date") ?? yesterday;
  if (!isDay(day)) return json(400, { error: "date is YYYY-MM-DD" });
  const errors: string[] = [];
  const missing = await notFoundCounts(options.store, day).catch((error: Error) => {
    errors.push(`not-found log: ${error.message}`);
    return [];
  });
  let stats: DayAnalytics | undefined;
  if (options.analytics) {
    stats = await options.analytics(day).catch((error: Error) => {
      errors.push(`analytics: ${error.message}`);
      return undefined;
    });
    errors.push(...(stats?.errors ?? []));
  } else {
    errors.push("analytics: no Netlify token configured");
  }
  const answered = stats && (stats.pageViews !== undefined || stats.topPages.length > 0);
  const doc: ExportDoc = {
    date: day,
    ...(stats?.pageViews !== undefined ? { pageViews: stats.pageViews } : {}),
    ...(stats?.visitors !== undefined ? { visitors: stats.visitors } : {}),
    topPages: stats?.topPages ?? [],
    topReferrers: stats?.topReferrers ?? [],
    topMissing: (missing.length ? missing : (stats?.topMissing ?? [])).slice(0, 50),
    topCountries: stats?.topCountries ?? [],
    ...(stats?.bandwidth !== undefined ? { bandwidth: stats.bandwidth } : {}),
    analytics: !answered ? "unavailable" : stats?.errors.length ? "partial" : "ok",
    errors,
  };
  return json(200, doc);
}
