import { type BoxProps, cx } from "./cx";
import { frame as frameLook, insetEdge } from "./looks";

export type GridCols = 1 | 2 | 3 | 4 | 6 | "auto" | "fill";
export type GridBreakpoint = "base" | "sm" | "md" | "lg" | "xl";

const colClass: Record<GridBreakpoint, Record<GridCols, string>> = {
  base: {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    6: "grid-cols-6",
    auto: "grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]",
    fill: "grid-cols-[repeat(auto-fill,minmax(14rem,1fr))]",
  },
  sm: {
    1: "sm:grid-cols-1",
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-4",
    6: "sm:grid-cols-6",
    auto: "sm:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]",
    fill: "sm:grid-cols-[repeat(auto-fill,minmax(14rem,1fr))]",
  },
  md: {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
    6: "md:grid-cols-6",
    auto: "md:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]",
    fill: "md:grid-cols-[repeat(auto-fill,minmax(14rem,1fr))]",
  },
  lg: {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    6: "lg:grid-cols-6",
    auto: "lg:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]",
    fill: "lg:grid-cols-[repeat(auto-fill,minmax(14rem,1fr))]",
  },
  xl: {
    1: "xl:grid-cols-1",
    2: "xl:grid-cols-2",
    3: "xl:grid-cols-3",
    4: "xl:grid-cols-4",
    6: "xl:grid-cols-6",
    auto: "xl:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]",
    fill: "xl:grid-cols-[repeat(auto-fill,minmax(14rem,1fr))]",
  },
};

export function gridCols(cols: Partial<Record<GridBreakpoint, GridCols>>): string {
  return cx(
    ...(["base", "sm", "md", "lg", "xl"] as const).map((bp) => {
      const n = cols[bp];
      return n === undefined ? undefined : colClass[bp][n];
    }),
  );
}

export const fillCols = { base: 2, md: 6 } as const satisfies Partial<
  Record<GridBreakpoint, GridCols>
>;

export function fillSpan(i: number, n: number): string {
  const halves = n % 3 === 0 ? 0 : n % 3 === 2 ? 2 : 4;
  return cx(
    n % 2 === 1 && i === n - 1 && "max-md:col-span-2",
    n === 1 ? "md:col-span-6" : i >= n - halves ? "md:col-span-3" : "md:col-span-2",
  );
}

export type RuledGridFrame = boolean | "rounded" | "square";
export type RuledGridRules = "gap" | "cells";
export type Ground = "ink" | "inset";

export const groundFill: Record<Ground, string> = {
  ink: "bg-ink",
  inset: "bg-inset",
};

export interface RuledGridProps extends BoxProps {
  cols?: Partial<Record<GridBreakpoint, GridCols>>;
  frame?: RuledGridFrame;
  rules?: RuledGridRules;
  ground?: Ground;
}

const frameClass = {
  ink: { rounded: frameLook, square: "border border-line" },
  inset: { rounded: insetEdge, square: "border border-inset-line" },
} as const;

const rulesClass: Record<RuledGridRules, string> = {
  gap: "gap-hairline bg-line",
  cells: "*:-me-hairline *:-mb-hairline *:border-e *:border-b *:border-line",
};

const groundClass: Record<Ground, string> = {
  ink: "*:bg-ink",
  inset: "*:bg-inset",
};

export function RuledGrid({
  as: Tag = "div",
  cols = { base: 2, md: "auto" },
  frame = true,
  rules = "gap",
  ground,
  className,
  ...rest
}: RuledGridProps) {
  return (
    <Tag
      className={cx(
        "m-0 grid list-none overflow-hidden p-0 *:m-0",
        rulesClass[rules],
        rules === "gap" ? groundClass[ground ?? "ink"] : ground && groundClass[ground],
        frame && frameClass[ground ?? "ink"][frame === "square" ? "square" : "rounded"],
        gridCols(cols),
        className,
      )}
      {...rest}
    />
  );
}
