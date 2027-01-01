// These Netlify Analytics endpoints are undocumented and need a personal access token, so each
// part is best effort.

export interface DayAnalytics {
  pageViews?: number;
  visitors?: number;
  topPages: { path: string; count: number }[];
  topReferrers: { referrer: string; count: number }[];
  topMissing: { path: string; count: number }[];
  topCountries: { country: string; count: number }[];
  bandwidth?: number;
  errors: string[];
}

export interface AnalyticsOptions {
  /** The sites that served the domain that day when left out. */
  siteId?: string;
  token: string;
  day: string;
  fetch?: typeof fetch;
  limit?: number;
  countryLimit?: number;
}

/** The Netlify site that served the domain until it moved, and the one that serves it since. */
export const oldSiteId = "033cc5a8-1836-409b-bcfe-90e50346fa18";
export const newSiteId = "5b13f066-6572-44be-b39a-6633da2e6aef";
/** The UTC day the domain moved. Each site holds the traffic of its own side, and both that day's. */
export const movedOn = "9999-12-31";

export const sitesOn = (day: string, moved = movedOn): string[] => [
  ...(day <= moved ? [oldSiteId] : []),
  ...(day >= moved ? [newSiteId] : []),
];

const base = (siteId: string) => `https://analytics.services.netlify.com/v2/${siteId}`;

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

export function sumSeries(body: unknown): number | undefined {
  const data = isRecord(body) ? body.data : body;
  if (!Array.isArray(data)) return undefined;
  let total = 0;
  for (const point of data) {
    const value = Array.isArray(point) ? point[1] : isRecord(point) ? point.count : undefined;
    if (typeof value !== "number" || !Number.isFinite(value)) return undefined;
    total += value;
  }
  return Math.round(total);
}

export function ranking(body: unknown): { name: string; count: number }[] {
  const data = isRecord(body) ? body.data : body;
  if (!Array.isArray(data)) return [];
  const out: { name: string; count: number }[] = [];
  for (const row of data) {
    if (!isRecord(row)) continue;
    const name = row.resource ?? row.path ?? row.source ?? row.name;
    if (typeof name === "string" && typeof row.count === "number") {
      out.push({ name, count: Math.round(row.count) });
    }
  }
  return out;
}

export function sumBandwidth(body: unknown): number | undefined {
  const data = isRecord(body) ? body.data : body;
  if (!Array.isArray(data) || data.length === 0) return undefined;
  let total = 0;
  for (const bucket of data) {
    const value = isRecord(bucket) ? bucket.siteBandwidth : undefined;
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return undefined;
    total += value;
  }
  return Math.round(total);
}

export function countryRanking(body: unknown): { country: string; count: number }[] {
  return ranking(body)
    .map(({ name, count }) => ({ country: name.toUpperCase(), count }))
    .filter((row) => /^[A-Z]{2}$/.test(row.country));
}

/** A total is left out when one of the sites did not give it, since half a day's count is wrong. */
const total = (values: (number | undefined)[]) =>
  values.reduce((a, b) => (a === undefined || b === undefined ? undefined : a + b));

function totalRanking<T extends { count: number }>(lists: T[][], name: (row: T) => string): T[] {
  const byName = new Map<string, T>();
  for (const row of lists.flat()) {
    const held = byName.get(name(row));
    byName.set(name(row), held ? { ...row, count: held.count + row.count } : row);
  }
  const size = Math.max(...lists.map((list) => list.length));
  return [...byName.values()].sort((a, b) => b.count - a.count).slice(0, size);
}

export function addSites(days: [DayAnalytics, ...DayAnalytics[]]): DayAnalytics {
  if (days.length === 1) return days[0];
  const bandwidth = total(days.map((d) => d.bandwidth));
  return {
    pageViews: total(days.map((d) => d.pageViews)),
    visitors: total(days.map((d) => d.visitors)),
    topPages: totalRanking(
      days.map((d) => d.topPages),
      (r) => r.path,
    ),
    topReferrers: totalRanking(
      days.map((d) => d.topReferrers),
      (r) => r.referrer,
    ),
    topMissing: totalRanking(
      days.map((d) => d.topMissing),
      (r) => r.path,
    ),
    topCountries: totalRanking(
      days.map((d) => d.topCountries),
      (r) => r.country,
    ),
    ...(bandwidth !== undefined ? { bandwidth } : {}),
    errors: days.flatMap((d) => d.errors),
  };
}

/** The traffic of the domain on a UTC day, from every site that served it then. */
export async function dayAnalytics(options: AnalyticsOptions): Promise<DayAnalytics> {
  const sites = options.siteId ? [options.siteId] : sitesOn(options.day);
  const days = await Promise.all(sites.map((siteId) => siteAnalytics({ ...options, siteId })));
  return addSites(days as [DayAnalytics, ...DayAnalytics[]]);
}

async function siteAnalytics(
  options: AnalyticsOptions & { siteId: string },
): Promise<DayAnalytics> {
  const doFetch = options.fetch ?? fetch;
  const from = Date.parse(`${options.day}T00:00:00Z`);
  // The range ends a millisecond before midnight, since ending at midnight also returns the next
  // day's first bucket.
  const to = from + 24 * 60 * 60 * 1000 - 1;
  const query = `from=${from}&to=${to}&timezone=UTC&resolution=day`;
  const limit = options.limit ?? 20;
  const errors: string[] = [];
  const get = async (path: string, extra = ""): Promise<unknown> => {
    try {
      const response = await doFetch(`${base(options.siteId)}/${path}?${query}${extra}`, {
        headers: { authorization: `Bearer ${options.token}`, accept: "application/json" },
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) throw new Error(`answered ${response.status}`);
      return await response.json();
    } catch (error) {
      errors.push(`${path}: ${(error as Error).message}`);
      return undefined;
    }
  };
  const [views, visitors, pages, sources, missing, countries, bandwidth] = await Promise.all([
    get("pageviews"),
    get("visitors"),
    get("ranking/pages", `&limit=${limit}`),
    get("ranking/sources", `&limit=${limit}`),
    get("ranking/not_found", `&limit=${limit}`),
    get("ranking/countries", `&limit=${options.countryLimit ?? 50}`),
    get("bandwidth"),
  ]);
  const bytes = sumBandwidth(bandwidth);
  return {
    pageViews: sumSeries(views),
    visitors: sumSeries(visitors),
    topPages: ranking(pages).map(({ name, count }) => ({ path: name, count })),
    topReferrers: ranking(sources).map(({ name, count }) => ({ referrer: name, count })),
    topMissing: ranking(missing).map(({ name, count }) => ({ path: name, count })),
    topCountries: countryRanking(countries),
    ...(bytes !== undefined ? { bandwidth: bytes } : {}),
    errors,
  };
}
