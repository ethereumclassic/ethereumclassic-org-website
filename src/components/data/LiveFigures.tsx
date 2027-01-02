import { useStore } from "@nanostores/react";
import { useEffect, useMemo, useState } from "react";
import { fill } from "../../i18n/format";
import { intlLocale } from "../../i18n/locales";
import { unpackPoints } from "../../live/chart-points";
import { ERA_LENGTH } from "../../live/derive";
import type { FigureKey, LiveDoc, LiveFigure } from "../../live/types";
import { mergeDocs } from "../../live/types";
import { $live, seedLive } from "../../stores/live";
import { Attribution, type AttributionWords } from "../ui/Attribution";
import {
  cx,
  figureLabel,
  fillCols,
  fillSpan,
  type GridBreakpoint,
  type GridCols,
  type Ground,
  Heading,
  linkQuiet,
  RuledGrid,
  statCellClass,
} from "../ui/primitives";
import { ShareBar } from "../ui/ShareBar";
import { TrendMark } from "../ui/TrendMark";
import { Sparkline } from "./Chart";
import { figureSources, isAgreed, type SourcePages } from "./figure-sources";
import { formatBreakdown, formatCell, formatTime } from "./live-format";
import { statGlyphs } from "./stat-glyphs";

export interface FigureWords extends AttributionWords {
  agreed: string;
}

/**
 * The first render uses the snapshot alone, so hydrated HTML matches the build even if another
 * island already filled the store.
 */
export function useLiveDoc(snapshot: LiveDoc): LiveDoc {
  const live = useStore($live);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    seedLive(snapshot);
    setHydrated(true);
  }, [snapshot]);
  return hydrated ? mergeDocs(snapshot, live) : snapshot;
}

export interface TrendWords {
  change: string;
}

export interface FigureTrends {
  lines: Partial<Record<FigureKey, string>>;
  changes: Partial<Record<FigureKey, number>>;
  days: number;
  words: TrendWords;
}

export interface FigureGroupProps {
  id: string;
  title: string;
  keys: FigureKey[];
}

type FigureSize = "md" | "lg";

const figureSize: Record<FigureSize, string> = {
  md: "text-[min(1.375rem,14.4cqi)]/[1.2] md:text-[min(1.75rem,14.4cqi)]/[1.15]",
  lg: "text-[clamp(1.25rem,10.8cqi,2.25rem)]/[1.1]",
};

const sparkHeight: Record<FigureSize, string> = { md: "h-8", lg: "h-12" };

export function meterOf(key: FigureKey, doc: LiveDoc): number | undefined {
  const value = doc.figures[key]?.value;
  if (value === undefined) return undefined;
  const clamp = (n: number) => Math.min(Math.max(n, 0), 1);
  switch (key) {
    case "supplyCapShare":
    case "workShareOfEthFreeze":
      return clamp(value / 100);
    case "blocksToNextEra":
      return clamp(1 - value / ERA_LENGTH);
    case "daysToNextEra": {
      const blocks = doc.figures.blocksToNextEra?.value;
      return blocks === undefined ? undefined : clamp(1 - blocks / ERA_LENGTH);
    }
    default:
      return undefined;
  }
}

function Change({
  change,
  days,
  words,
  locale,
}: {
  change: number;
  days: number;
  words: TrendWords;
  locale: string;
}) {
  const percent = (signDisplay: "never" | "exceptZero") =>
    new Intl.NumberFormat(intlLocale(locale), {
      style: "percent",
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
      signDisplay,
    }).format(change);
  const said = fill(words.change, { change: percent("exceptZero"), days });
  return (
    <TrendMark
      data-figure-change=""
      trend={Math.abs(change) < 0.0005 ? "flat" : change > 0 ? "up" : "down"}
      text={percent("never")}
      said={said}
      title={said}
      className="font-mono text-meta"
    />
  );
}

export function LiveFigureValue({
  name,
  figure,
  locale = "en",
  size = "md",
  line,
  change,
  meter,
  trends,
}: {
  name: FigureKey;
  figure: LiveFigure;
  locale?: string;
  size?: FigureSize;
  line?: string;
  change?: number;
  meter?: number;
  trends?: Pick<FigureTrends, "days" | "words">;
}) {
  const points = useMemo(() => (line ? unpackPoints(line) : []), [line]);
  return (
    <div
      data-figure={name}
      data-stale={figure.stale ? "" : undefined}
      className="@container flex flex-1 flex-col gap-v-2 tabular-nums"
    >
      <data
        value={String(figure.value)}
        className={cx(
          "font-mono font-medium tabular-nums wrap-anywhere",
          figureSize[size],
          figure.stale ? "text-dim" : "text-head",
        )}
      >
        <bdi>{formatCell(name, figure.value, locale)}</bdi>
      </data>
      {points.length > 1 ? (
        <div className="flex items-end gap-x-3">
          <Sparkline points={points} className={cx("min-w-0 flex-1", sparkHeight[size])} />
          {change !== undefined && trends ? (
            <Change change={change} days={trends.days} words={trends.words} locale={locale} />
          ) : null}
        </div>
      ) : meter !== undefined ? (
        <ShareBar share={meter} track data-figure-meter="" />
      ) : null}
    </div>
  );
}

export function LiveFigures({
  snapshot,
  keys = [],
  groups,
  labels,
  notes,
  pages,
  words,
  history,
  trends,
  size = "md",
  cols,
  breakdown = true,
  ground,
  locale = "en",
}: {
  ground?: Ground;
  snapshot: LiveDoc;
  keys?: FigureKey[];
  groups?: FigureGroupProps[];
  labels: Record<FigureKey, string>;
  notes?: Partial<Record<FigureKey, string>>;
  history?: Partial<Record<FigureKey, string>>;
  pages: SourcePages;
  words: FigureWords;
  trends?: FigureTrends;
  size?: FigureSize;
  cols?: Partial<Record<GridBreakpoint, GridCols>>;
  breakdown?: boolean;
  locale?: string;
}) {
  const doc = useLiveDoc(snapshot);
  const grid = (list: FigureKey[]) => {
    const shown = list.flatMap((key) => {
      const figure = doc.figures[key];
      return figure ? [[key, figure] as const] : [];
    });
    if (shown.length === 0) return null;
    return (
      <RuledGrid as="dl" rules="cells" cols={cols ?? fillCols} ground={ground}>
        {shown.map(([key, figure], i) => (
          <div
            key={key}
            className={cx(statCellClass, "relative", !cols && fillSpan(i, shown.length))}
          >
            <dt className={cx(figureLabel, "pe-6")}>
              {history?.[key] ? (
                <a href={history[key]} className={linkQuiet} data-history-link={key}>
                  {labels[key]}
                </a>
              ) : (
                labels[key]
              )}
            </dt>
            <dd className="m-0 flex flex-1 flex-col">
              <LiveFigureValue
                name={key}
                figure={figure}
                locale={locale}
                size={size}
                line={trends?.lines[key]}
                change={trends?.changes[key]}
                meter={meterOf(key, doc)}
                trends={trends}
              />
              {breakdown &&
              figure.breakdown &&
              formatBreakdown(figure.breakdown, figure.value, locale) ? (
                <div className="mt-v-2 text-meta text-copy">
                  {formatBreakdown(figure.breakdown, figure.value, locale)}
                </div>
              ) : null}
              <Attribution
                icon
                className="absolute end-3 top-tile-y"
                time={figure.fetchedAt}
                timeText={formatTime(figure.fetchedAt, locale)}
                sources={figureSources(figure, pages)}
                words={words}
                lead={isAgreed(figure) ? words.agreed : undefined}
                note={figure.note && (notes?.[key] ?? figure.note)}
                stale={figure.stale}
              />
            </dd>
          </div>
        ))}
      </RuledGrid>
    );
  };
  if (!groups) return <div data-live={doc.generatedAt}>{grid(keys)}</div>;
  return (
    <div data-live={doc.generatedAt} className="flex flex-col gap-v-10">
      {groups.map((group) => {
        const figures = grid(group.keys);
        const Glyph = statGlyphs[group.id];
        return figures ? (
          <div key={group.id} data-figure-group={group.id}>
            <Heading level={3} id={group.id} className="mt-0 mb-v-3">
              {Glyph ? <Glyph className="me-[0.4em] text-dim" /> : null}
              {group.title}
            </Heading>
            {figures}
          </div>
        ) : null;
      })}
    </div>
  );
}
