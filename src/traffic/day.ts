import { trafficObject } from "../schemas/records";

export interface TrafficDay {
  date: string;
  pageViews?: number;
  visitors?: number;
  topPages: { path: string; count: number }[];
  topReferrers: { referrer: string; count: number }[];
  topMissing: { path: string; count: number }[];
  topCountries?: { country: string; count: number }[];
  bandwidth?: number;
}

export const parseTrafficDay = (value: unknown): TrafficDay =>
  trafficObject.parse(value) as TrafficDay;

export interface TrafficSource {
  pageViews?: number;
  visitors?: number;
  topPages: { path: string; count: number }[];
  topReferrers: { referrer: string; count: number }[];
  topMissing: { path: string; count: number }[];
  topCountries?: { country: string; count: number }[];
  bandwidth?: number;
}

export const rankingRows = 20;
export const countryRows = 50;

/**
 * Netlify keeps visitors for less time than page views and answers 0 past that, so 0 visitors with
 * page views is left out as unknown.
 */
export function trafficDay(date: string, doc: TrafficSource): TrafficDay {
  const cut = <T>(rows: T[], n = rankingRows) => rows.slice(0, n);
  const visitorsKnown = doc.visitors !== undefined && !(doc.visitors === 0 && doc.pageViews);
  return parseTrafficDay({
    date,
    ...(doc.pageViews !== undefined ? { pageViews: doc.pageViews } : {}),
    ...(visitorsKnown ? { visitors: doc.visitors } : {}),
    topPages: cut(doc.topPages),
    topReferrers: cut(doc.topReferrers),
    topMissing: cut(doc.topMissing),
    ...(doc.topCountries?.length ? { topCountries: cut(doc.topCountries, countryRows) } : {}),
    ...(doc.bandwidth !== undefined ? { bandwidth: doc.bandwidth } : {}),
  });
}

const larger = (a?: number, b?: number) =>
  a === undefined ? b : b === undefined ? a : Math.max(a, b);

/**
 * A day's counts grow while Netlify keeps it and shrink as it drops the day, so a re-pull keeps
 * the larger count and the old ranking if the new one is empty.
 */
export function keepOld(old: TrafficDay, fresh: TrafficDay): TrafficDay {
  const rows = <T>(next: T[] | undefined, prev: T[] | undefined) =>
    next?.length ? next : prev?.length ? prev : next;
  return parseTrafficDay({
    ...fresh,
    pageViews: larger(old.pageViews, fresh.pageViews),
    visitors: larger(old.visitors || undefined, fresh.visitors),
    topPages: rows(fresh.topPages, old.topPages),
    topReferrers: rows(fresh.topReferrers, old.topReferrers),
    topMissing: rows(fresh.topMissing, old.topMissing),
    topCountries: rows(fresh.topCountries, old.topCountries),
    bandwidth: larger(old.bandwidth, fresh.bandwidth),
  });
}
