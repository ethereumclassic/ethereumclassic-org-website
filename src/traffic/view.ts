import type { TrafficDay } from "./day";

export const windowDays = 28;

export interface TrendPoint {
  date: string;
  pageViews?: number;
  visitors?: number;
}

export interface Ranked {
  key: string;
  count: number;
  share: number;
}

export interface TrafficView {
  trend: TrendPoint[];
  window: { from: string; to: string; days: number };
  pageViews: number;
  visitorDays: number;
  visitorDaysKnown: number;
  countries: Ranked[];
}

const dayMs = 24 * 60 * 60 * 1000;
const shift = (date: string, days: number) =>
  new Date(Date.parse(`${date}T00:00:00Z`) + days * dayMs).toISOString().slice(0, 10);

export function trafficView(files: readonly TrafficDay[]): TrafficView | undefined {
  const days = [...files].sort((a, b) => a.date.localeCompare(b.date));
  const last = days.at(-1);
  if (!last) return undefined;
  const from = shift(last.date, -(windowDays - 1));
  const inWindow = days.filter((d) => d.date >= from);
  const pageViews = inWindow.reduce((n, d) => n + (d.pageViews ?? 0), 0);
  const withVisitors = inWindow.filter((d) => d.visitors !== undefined);

  const countries = new Map<string, number>();
  for (const day of inWindow)
    for (const { country, count } of day.topCountries ?? [])
      countries.set(country, (countries.get(country) ?? 0) + count);
  const countryWhole = [...countries.values()].reduce((a, b) => a + b, 0);

  return {
    trend: days.map((d) => ({ date: d.date, pageViews: d.pageViews, visitors: d.visitors })),
    window: { from: inWindow[0]?.date ?? last.date, to: last.date, days: inWindow.length },
    pageViews,
    visitorDays: withVisitors.reduce((n, d) => n + (d.visitors ?? 0), 0),
    visitorDaysKnown: withVisitors.length,
    countries: [...countries]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([key, count]) => ({ key, count, share: count / countryWhole })),
  };
}
