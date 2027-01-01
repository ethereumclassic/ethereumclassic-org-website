import { fill, formatDay } from "../../i18n/format";
import { intlLocale } from "../../i18n/locales";
import type { TrendPoint } from "../../traffic/view";
import { Attribution, type AttributionWords } from "../ui/Attribution";
import { Chart, type ChartPoint, type ChartWords } from "./Chart";

export interface TrafficTrendStrings {
  pageViews: string;
  visitors: string;
  trendLabel: string;
  noVisitors: string;
  window: string;
  note: string;
  attribution: AttributionWords;
  chart: ChartWords;
}

export function TrafficTrend({
  points,
  windowFrom,
  strings,
  locale = "en",
}: {
  points: readonly TrendPoint[];
  windowFrom: string;
  strings: TrafficTrendStrings;
  locale?: string;
}) {
  const n = points.length;
  if (n === 0) return null;
  const whole = new Intl.NumberFormat(intlLocale(locale));
  const known = (list: (number | undefined)[]) => list.filter((v): v is number => v !== undefined);
  const viewsKnown = known(points.map((p) => p.pageViews));
  const visitorsKnown = known(points.map((p) => p.visitors));
  const peak = points.reduce((a, b) => ((b.pageViews ?? 0) > (a.pageViews ?? 0) ? b : a));
  const summary = fill(strings.trendLabel, {
    from: formatDay(points[0]?.date ?? "", locale),
    to: formatDay(points.at(-1)?.date ?? "", locale),
    minViews: whole.format(Math.min(...viewsKnown)),
    maxViews: whole.format(Math.max(...viewsKnown)),
    maxDate: formatDay(peak.date, locale),
    minVisitors: visitorsKnown.length ? whole.format(Math.min(...visitorsKnown)) : "0",
    maxVisitors: visitorsKnown.length ? whole.format(Math.max(...visitorsKnown)) : "0",
  });
  const at = (date: string) => Date.parse(`${date}T00:00:00Z`);
  const line = (pick: (p: TrendPoint) => number | undefined): ChartPoint[] =>
    points.flatMap((p) => {
      const v = pick(p);
      return v === undefined ? [] : [[at(p.date), v] as ChartPoint];
    });

  return (
    <figure className="m-0" data-traffic-trend="">
      <Chart
        id="traffic"
        series={[
          { key: "views", label: strings.pageViews, points: line((p) => p.pageViews) },
          {
            key: "visitors",
            label: strings.visitors,
            points: line((p) => p.visitors),
            tone: "head",
          },
        ]}
        words={{ ...strings.chart, none: strings.noVisitors }}
        presets={["week", "month", "all"]}
        band={{ from: at(windowFrom), label: strings.window }}
        legend
        endLabels
        axisWidth="3.25rem"
        aside={<Attribution icon words={strings.attribution} note={strings.note} />}
        summary={() => summary}
        formatValue={(v) => whole.format(Math.round(v))}
        formatTime={(ms) => formatDay(new Date(ms).toISOString().slice(0, 10), locale)}
      />
    </figure>
  );
}
