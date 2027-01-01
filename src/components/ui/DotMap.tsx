import { worldCols, worldDots, worldRows } from "../landing/world-map";
import { cx, type Hooks } from "./primitives";

export interface DotMapBubble {
  key: string;
  x: number;
  y: number;
  r: number;
  title: string;
}

export interface DotMapProps {
  label: string;
  bubbles: readonly DotMapBubble[];
  svgHooks?: Hooks;
  bubbleHook?: `data-${string}`;
  className?: string;
}

export function DotMap({
  label,
  bubbles,
  svgHooks,
  bubbleHook = "data-country",
  className,
}: DotMapProps) {
  return (
    <svg
      viewBox={`-1 -1 ${worldCols + 1} ${worldRows + 1}`}
      className={cx("block h-auto w-full", className)}
      role="img"
      aria-label={label}
      {...svgHooks}
    >
      <path
        d={worldDots}
        fill="none"
        strokeWidth={0.42}
        strokeLinecap="round"
        strokeDasharray="0 1"
        className="stroke-current text-line-strong"
      />
      {bubbles.map((b) => (
        <circle
          key={b.key}
          cx={b.x}
          cy={b.y}
          r={b.r}
          className="fill-accent-wash stroke-accent"
          strokeWidth={0.22}
          data-title={b.title}
          {...{ [bubbleHook]: b.key }}
        />
      ))}
    </svg>
  );
}
