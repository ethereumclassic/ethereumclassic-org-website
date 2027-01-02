import { fill } from "../../i18n/format";
import { getLocale, intlLocale } from "../../i18n/locales";
import type { PagesUi } from "../../i18n/ui-pages";
import { DAY_MS } from "../../live/chart-points";
import { ETH_FROZEN_WORK } from "../../live/derive";
import ethDays from "../../live/eth-work.json";
import type { LiveDoc } from "../../live/types";
import { victoryProjection } from "../../live/victory";
import { Attribution, type AttributionWords } from "../ui/Attribution";
import { Chart, type ChartPoint, type ChartWords } from "./Chart";
import { useLiveDoc } from "./LiveFigures";
import { formatFigure } from "./live-format";

interface Props {
  history: ChartPoint[];
  snapshot: LiveDoc;
  locale: string;
  strings: PagesUi["stats"]["victory"];
  words: ChartWords;
  attribution: AttributionWords;
}

export function VictoryDay({ snapshot, locale, strings, words, attribution, history }: Props) {
  const projection = victoryProjection(useLiveDoc(snapshot).figures);
  const title = (
    <h3 id="victory-day" className="mt-0 mb-v-3">
      {strings.heading}
    </h3>
  );
  if (!projection || projection.reached) {
    return (
      <div className="mt-v-10">
        {title}
        <p>{projection?.reached ? strings.reached : strings.needs}</p>
      </div>
    );
  }
  const { work, rate, start, crossing } = projection;
  const date = new Intl.DateTimeFormat(intlLocale(locale), {
    day: "numeric",
    month: "short",
    year: "numeric",
    calendar: "gregory",
    timeZone: "UTC",
  });
  const hashes = (n: number) =>
    new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 3 }).format(n / 1e21) +
    " ZH";
  const target = date.format(crossing);
  const rateText = formatFigure("hashrate", rate.value, locale);
  const own = (text: string) => (getLocale(locale).dir === "rtl" ? `\u2068${text}\u2069` : text);
  const values = {
    work: own(hashes(work.value)),
    rate: own(rateText),
    threshold: own(hashes(ETH_FROZEN_WORK)),
    date: own(target),
  };
  // Coin Metrics daily ETH HashRate (TH/s) integrated over UTC days, sampled monthly through
  // the last complete day before the Merge.
  const merge = Date.parse("2022-09-15T06:42:42Z");
  const eth: ChartPoint[] = ethDays.map(([day, value]) => [
    Date.parse(String(day)) + DAY_MS,
    Number(value),
  ]);
  const points: ChartPoint[] = history.filter(([time]) => time < start);
  const steps = Math.max(1, Math.min(1000, Math.ceil((crossing - start) / (21 * DAY_MS))));
  for (let i = 0; i <= Math.ceil(steps * 1.15); i++) {
    const elapsed = ((crossing - start) * i) / steps;
    points.push([start + elapsed, work.value + (elapsed * rate.value) / 1000]);
  }
  const end: ChartPoint = [merge, ETH_FROZEN_WORK];
  eth.push(end);
  let i = 1;
  const reference: ChartPoint[] = points.map(([time]) => {
    if (time >= merge) return [time, ETH_FROZEN_WORK];
    while (i < eth.length - 1 && (eth[i] ?? end)[0] < time) i++;
    const [a, low] = eth[i - 1] ?? end;
    const [b, high] = eth[i] ?? end;
    return [time, low + (high - low) * Math.max(0, (time - a) / (b - a))];
  });
  if (reference[0] && reference[0][0] < merge)
    reference.splice(
      reference.findIndex(([t]) => t >= merge),
      0,
      [merge, ETH_FROZEN_WORK],
    );
  return (
    <section className="mt-v-10" aria-labelledby="victory-day" data-victory-day="">
      {title}
      <time
        className="mb-v-4 block font-mono text-2xl text-head"
        dateTime={new Date(crossing).toISOString()}
      >
        {target} UTC
      </time>
      <Chart
        id="victory-day"
        words={words}
        presets={["all"]}
        aside={
          <Attribution
            icon
            words={attribution}
            stale={work.stale || rate.stale}
            time={rate.fetchedAt}
            timeText={`${date.format(Date.parse(rate.fetchedAt))} UTC`}
            sources={[
              { name: strings.work, href: work.source.url, external: true },
              { name: strings.hashrate, href: rate.source.url, external: true },
              {
                name: "Coin Metrics",
                href: "https://github.com/coinmetrics/data/blob/master/csv/eth.csv",
                external: true,
                detail: strings.ethHashrate,
              },
              {
                name: strings.merge,
                href: "https://blog.ethereum.org/2022/08/24/mainnet-merge-announcement",
                external: true,
              },
            ]}
            note={fill(strings.note, values)}
          />
        }
        legend
        marker={{ time: crossing, value: ETH_FROZEN_WORK, label: target }}
        band={{ from: start, label: strings.projection }}
        series={[
          { key: "projection", label: strings.etc, points },
          {
            key: "threshold",
            label: strings.eth,
            tone: "head",
            reference: true,
            points: reference,
          },
        ]}
        formatValue={hashes}
        formatTime={(ms) => date.format(ms)}
        summary={() => fill(strings.summary, values)}
      />
    </section>
  );
}
