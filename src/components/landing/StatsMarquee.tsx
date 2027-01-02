import { type CSSProperties, useEffect, useState } from "react";
import { fill } from "../../i18n/format";
import { intlLocale } from "../../i18n/locales";
import { shownChange, shownEntryChange, trendOf } from "../../live/change";
import type { FigureKey, LiveChange, LiveDoc, LiveFigure } from "../../live/types";
import { useLiveDoc } from "../data/LiveFigures";
import {
  BREAKDOWN_SEPARATOR,
  breakdownEntries,
  compactAmount,
  type FigureTitleWords,
  figureTitle,
  formatFigure,
  formatTime,
} from "../data/live-format";
import { cx, figureLabel, glass } from "../ui/primitives";
import { TrendMark } from "../ui/TrendMark";

export interface MarqueeItem {
  key: FigureKey;
  label: string;
  with?: { key: FigureKey; template: string };
  cap?: { value: number; template: string };
}

export interface StatsMarqueeProps {
  snapshot: LiveDoc;
  items: MarqueeItem[];
  label: string;
  locale?: string;
  change: ChangeWords;
  titles?: FigureTitleWords;
  separator?: string;
}

export interface ChangeWords {
  up: string;
  down: string;
  flat: string;
  basis: string;
}

function Change({
  change,
  words,
  locale,
}: {
  change: LiveChange;
  words: ChangeWords;
  locale: string;
}) {
  const trend = trendOf(change);
  const pct = (sign: "exceptZero" | "never") =>
    new Intl.NumberFormat(intlLocale(locale), {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
      signDisplay: trend === "flat" ? "never" : sign,
    }).format(trend === "flat" ? 0 : change.pct);
  const basis = fill(words.basis, {
    time: formatTime(change.from, locale),
    source: change.source.name,
  });
  return (
    <TrendMark
      trend={trend}
      text={`${pct("exceptZero")}%`}
      said={fill(words[trend], { pct: pct("never") })}
      title={basis}
      className="mq-change font-medium tabular-nums"
    />
  );
}

function Figure({
  item,
  doc,
  locale,
  now,
  words,
  titles,
  separator = BREAKDOWN_SEPARATOR,
}: {
  item: MarqueeItem;
  doc: LiveDoc;
  locale: string;
  now?: number;
  words: ChangeWords;
  titles?: FigureTitleWords;
  separator?: string;
}) {
  const figure = doc.figures[item.key] as LiveFigure;
  const extra = item.with ? doc.figures[item.with.key] : undefined;
  const change = now === undefined ? undefined : shownChange(figure, now);
  return (
    <li
      data-figure={item.key}
      data-stale={figure.stale ? "" : undefined}
      title={figureTitle(figure, titles, locale)}
      className="ps-gutter pe-7 text-copy not-first:border-s not-first:border-line not-first:ps-7"
    >
      <span className={cx("mq-label", figureLabel)}>{item.label}</span>{" "}
      <data
        dir="auto"
        className={`mq-value font-medium ${figure.stale ? "text-dim" : "text-head"}`}
        value={String(figure.value)}
      >
        {item.cap
          ? fill(item.cap.template, {
              n: compactAmount(figure.value, locale),
              cap: compactAmount(item.cap.value, locale),
            })
          : formatFigure(item.key, figure.value, locale)}
      </data>
      {change ? (
        <>
          {" "}
          <Change change={change} words={words} locale={locale} />
        </>
      ) : null}
      {extra && item.with ? (
        <span className="mq-extra text-copy">
          {" "}
          {fill(item.with.template, { n: formatFigure(item.with.key, extra.value, locale) })}
        </span>
      ) : null}
      {figure.breakdown ? (
        <span className="mq-extra text-copy">
          {breakdownEntries(figure.breakdown, figure.value, locale).map(
            ({ client, name, count, share }) => {
              const entry = now === undefined ? undefined : shownEntryChange(figure, client, now);
              return (
                <span key={client} data-client={client} title={count}>
                  {separator}
                  {name} {share}
                  {entry ? (
                    <>
                      {" "}
                      <Change change={entry} words={words} locale={locale} />
                    </>
                  ) : null}
                </span>
              );
            },
          )}
        </span>
      ) : null}
    </li>
  );
}

const seam = "[&>li:first-child]:border-s [&>li:first-child]:border-line [&>li:first-child]:ps-7";

export function StatsMarquee({
  snapshot,
  items,
  label,
  locale = "en",
  change: words,
  titles,
  separator,
}: StatsMarqueeProps) {
  const doc = useLiveDoc(snapshot);
  const [moving, setMoving] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const now = hydrated ? Date.now() : undefined;
  useEffect(() => {
    setHydrated(true);
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setMoving(!query.matches);
    set();
    query.addEventListener("change", set);
    return () => query.removeEventListener("change", set);
  }, []);
  const shown = items.filter((item) => doc.figures[item.key]);
  const row = (hidden: boolean) => (
    <ul
      className={cx("mq-row flex h-full items-center whitespace-nowrap", moving && seam)}
      aria-hidden={hidden ? "true" : undefined}
    >
      {shown.map((item) => (
        <Figure
          key={item.key}
          item={item}
          doc={doc}
          locale={locale}
          now={now}
          words={words}
          titles={titles}
          separator={separator}
        />
      ))}
    </ul>
  );
  return (
    <section
      className={cx(
        "marquee sticky bottom-0 z-5 -mt-[var(--marquee-height)] h-[var(--marquee-height)] overflow-hidden border-y border-line font-mono text-meta leading-none data-[marquee=static]:overflow-x-auto",
        glass,
      )}
      aria-label={label}
      data-marquee={moving ? "moving" : "static"}
      data-pagefind-ignore=""
    >
      <div
        className="mq-track flex h-full w-max"
        style={{ "--mq-items": shown.length } as CSSProperties}
      >
        {row(false)}
        {moving ? row(true) : null}
      </div>
    </section>
  );
}
