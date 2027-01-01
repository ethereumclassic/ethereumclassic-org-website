import type { CSSProperties } from "react";
import { type BoxProps, cx } from "./cx";
import { rowBleed, rowColumns } from "./looks";

export const rowListEdges = ["bleed", "framed"] as const;
export type RowListEdge = (typeof rowListEdges)[number];

const edgeClass: Record<RowListEdge, string> = {
  bleed: rowBleed,
  framed: "*:first:after:hidden",
};

export interface RowListProps extends BoxProps {
  edge?: RowListEdge;
  grid?: boolean;
}

export function RowList({
  as: Tag = "ul",
  edge = "bleed",
  grid = false,
  className,
  ...rest
}: RowListProps) {
  return (
    <Tag
      data-listing-rows=""
      data-listing-grid={grid ? "" : undefined}
      className={cx("list-none p-0", edgeClass[edge], grid && rowColumns, className)}
      style={
        grid ? ({ "--row-cols": 3, "--row-min": "min(100%, 22rem)" } as CSSProperties) : undefined
      }
      {...rest}
    />
  );
}
