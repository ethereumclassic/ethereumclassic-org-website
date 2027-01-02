import type { Trend } from "../../live/change";
import { TrendIcon } from "./Icons";
import { cx } from "./primitives";

const trendClass: Record<Trend, string> = {
  up: "text-accent",
  down: "text-fault",
  flat: "text-dim",
};

export interface TrendMarkProps {
  trend: Trend;
  text: string;
  said: string;
  title: string;
  className?: string;
  [hook: `data-${string}`]: string | undefined;
}

export function TrendMark({ trend, text, said, title, className, ...hooks }: TrendMarkProps) {
  return (
    <span
      {...hooks}
      data-trend={trend}
      title={title}
      className={cx("whitespace-nowrap", trendClass[trend], className)}
    >
      <span aria-hidden="true" dir="ltr">
        <TrendIcon trend={trend} /> {text}
      </span>
      <span data-visually-hidden="" className="sr-only">
        {said}
      </span>
    </span>
  );
}
