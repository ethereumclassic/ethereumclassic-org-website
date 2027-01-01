import type { FigureKey, LiveDoc } from "../../live/types";
import { LiveFigureValue, meterOf, useLiveDoc } from "../data/LiveFigures";
import { type FigureTitleWords, figureTitle } from "../data/live-format";
import {
  cx,
  figureLabel,
  focusRingInset,
  linkQuiet,
  RuledGrid,
  statCellClass,
} from "../ui/primitives";
import type { NumbersData } from "./landing-data";

export interface NumbersProps {
  snapshot: LiveDoc;
  data: Pick<NumbersData, "live" | "history" | "sparks">;
  strings: {
    trend: string;
    figures: Record<FigureKey, string>;
    titles: FigureTitleWords;
  };
  locale?: string;
}

export function Numbers({ snapshot, data, strings, locale = "en" }: NumbersProps) {
  const doc = useLiveDoc(snapshot);
  const { lines, changes, days } = data.sparks;
  const trends = { days, words: { change: strings.trend } };
  return (
    <RuledGrid as="dl" cols={{ base: 2 }} frame="square" ground="inset" className="numbers">
      {data.live.map((key) => {
        const figure = doc.figures[key];
        return figure ? (
          <div
            key={key}
            className={statCellClass}
            title={figureTitle(figure, strings.titles, locale)}
          >
            <dt className={cx(figureLabel, "grow")}>
              <a href={data.history[key]} className={cx(linkQuiet, focusRingInset)}>
                {strings.figures[key]}
              </a>
            </dt>
            <dd className="flex flex-col">
              <LiveFigureValue
                name={key}
                figure={figure}
                locale={locale}
                size="lg"
                line={lines[key]}
                change={changes[key]}
                meter={meterOf(key, doc)}
                trends={trends}
              />
            </dd>
          </div>
        ) : null;
      })}
    </RuledGrid>
  );
}
