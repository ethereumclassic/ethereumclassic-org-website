import { useEffect, useMemo, useRef, useState } from "react";
import { fill, formatDay, formatDayTime } from "../../i18n/format";
import { intlLocale } from "../../i18n/locales";
import { DAY_MS, dayDeltas, unpackPoints } from "../../live/chart-points";
import type { DailyRow, Point } from "../../live/history";
import type { HistoryFormat, HistoryStat } from "../../live/history-view";
import { Attribution, type AttributionProps } from "../ui/Attribution";
import { Chart, type ChartPoint, type ChartWords } from "./Chart";
import { si } from "./live-format";

export type { ChartPoint } from "./Chart";

export interface HistoryChartWords extends ChartWords {
  summary: string;
  liveNone: string;
  empty: string;
}

const endOfDay = (day: string) => Date.parse(`${day}T00:00:00Z`) + DAY_MS;

const statColumn: Record<HistoryStat, 1 | 2 | 3 | 4> = { mean: 1, low: 2, high: 3, last: 4 };

export const dailyPoints = (daily: readonly DailyRow[], stat: HistoryStat = "last"): ChartPoint[] =>
  daily.map((row) => [endOfDay(row[0]), row[statColumn[stat]]]);

export function mergeHistory(
  backfill: readonly ChartPoint[],
  daily: readonly DailyRow[] = [],
  points: readonly Point[] = [],
  stat: HistoryStat = "last",
): ChartPoint[] {
  const byTime = new Map<number, number>(backfill);
  for (const [t, v] of dailyPoints(daily, stat)) byTime.set(t, v);
  for (const [t, v] of points) byTime.set(t * 1000, v);
  return [...byTime].sort((a, b) => a[0] - b[0]);
}

const dayText = (ms: number, locale: string) =>
  formatDay(new Date(ms - 1).toISOString().slice(0, 10), locale);

export function formatHistory(
  format: HistoryFormat,
  v: number,
  locale: string,
  axis = false,
): string {
  const tag = intlLocale(locale);
  const num = (digits: number) => new Intl.NumberFormat(tag, { maximumFractionDigits: digits });
  const short = (keepSpace = false) => si(v, { min: 0, max: axis ? 1 : 2 }, locale, keepSpace);
  const big = axis && Math.abs(v) >= 1e6;
  switch (format) {
    case "si-hash":
      return `${short(true)}H/s`;
    case "si":
      return short();
    case "percent":
      return `${num(axis ? 1 : 3).format(v)}%`;
    case "usd":
      return big
        ? `$${short().replace(" ", "")}`
        : new Intl.NumberFormat(tag, { style: "currency", currency: "USD" }).format(v);
    case "seconds":
      return `${num(2).format(v)} s`;
    case "etc":
      return `${big ? short() : Math.abs(v) < 1 ? new Intl.NumberFormat(tag, { maximumSignificantDigits: 3 }).format(v) : num(Math.abs(v) < 1000 ? 2 : 0).format(v)} ETC`;
    case "gwei":
      return `${num(2).format(v)} gwei`;
    default:
      return big ? short().replace(" ", "") : num(0).format(v);
  }
}

export function HistoryChart({
  id,
  series,
  label,
  data,
  full,
  words,
  about,
  format,
  stat = "last",
  delta = false,
  daily = false,
  live = true,
  locale = "en",
}: {
  id: string;
  series: string;
  label: string;
  data: string;
  full?: string;
  words: HistoryChartWords;
  about?: Pick<AttributionProps, "sources" | "note" | "words">;
  format: HistoryFormat;
  stat?: HistoryStat;
  delta?: boolean;
  daily?: boolean;
  live?: boolean;
  locale?: string;
}) {
  const [extra, setExtra] = useState<{ daily: DailyRow[]; points: Point[] } | undefined>();
  const [days, setDays] = useState<ChartPoint[] | undefined>();
  const asked = useRef(false);
  const daysOnly = daily || delta || stat !== "last";

  useEffect(() => {
    if (!live) return;
    const ask = (r: string) =>
      fetch(`/live-history.json?series=${encodeURIComponent(series)}&range=${r}`)
        .then((res) => (res.ok ? res.json() : undefined))
        .catch(() => undefined);
    void Promise.all([ask("all"), daysOnly ? undefined : ask("7d")]).then(([all, week]) =>
      setExtra({
        daily: Array.isArray(all?.daily) ? all.daily : [],
        points: Array.isArray(week?.points) ? week.points : [],
      }),
    );
  }, [series, live, daysOnly]);

  const loadDays = () => {
    if (asked.current || !full) return;
    asked.current = true;
    fetch(full)
      .then((res) => (res.ok ? res.text() : undefined))
      .then((text) => {
        if (text !== undefined) setDays(unpackPoints(text.trim()));
      })
      .catch(() => {
        asked.current = false;
      });
  };

  const merged = useMemo(() => {
    const base = days ?? unpackPoints(data);
    if (!extra) return base;
    if (!delta) return mergeHistory(base, extra.daily, extra.points, stat);
    const fresh = dayDeltas(dailyPoints(extra.daily, stat));
    return [...new Map<number, number>([...base, ...fresh])].sort((a, b) => a[0] - b[0]);
  }, [data, days, extra, delta, stat]);

  const fmt = (v: number, axis = false) => formatHistory(format, v, locale, axis);
  const timeText = (t: number) =>
    t % DAY_MS === 0 ? dayText(t, locale) : formatDayTime(new Date(t).toISOString(), locale);

  if (merged.length === 0)
    return (
      <p className="m-0 text-small text-dim" data-history-chart={id} data-history-empty="">
        {extra || !live ? words.empty : words.liveNone}
      </p>
    );

  return (
    <figure className="m-0" data-history-chart={id}>
      <Chart
        id={id}
        series={[{ key: id, label, points: merged }]}
        words={words}
        presets={["week", "month", "year", "all"]}
        formatValue={fmt}
        formatTime={timeText}
        onEngage={loadDays}
        summary={({ from, to, low, high }) =>
          fill(words.summary, {
            label,
            from: dayText(from, locale),
            to: dayText(to, locale),
            low: fmt(low),
            high: fmt(high),
          })
        }
        aside={about ? <Attribution icon {...about} /> : null}
      />
    </figure>
  );
}
