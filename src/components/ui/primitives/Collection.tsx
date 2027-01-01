import type { CSSProperties } from "react";
import { type BoxProps, cx } from "./cx";
import { rowBleed, rowColumns } from "./looks";

export type CollectionMode = "list" | "grid" | "auto";

const columnCap = 3;
export const spillFrom = 13;

export interface CollectionOptions {
  layout?: CollectionMode;
  gridFrom?: number;
  wideFrom?: number;
  breakout?: boolean;
  maxCols?: number;
  inColumn?: number;
  min?: string;
  wide?: boolean;
  align?: boolean;
}

export interface CollectionLayout {
  mode: "list" | "grid";
  wide: boolean;
  cols: number;
}

function balanced(count: number, cap: number): number {
  return Math.ceil(count / Math.ceil(count / cap));
}

export function collectionLayout(count: number, options: CollectionOptions = {}): CollectionLayout {
  const {
    layout = "auto",
    gridFrom = 3,
    wideFrom = spillFrom,
    maxCols = 4,
    breakout = true,
  } = options;
  const grid = layout === "grid" || (layout === "auto" && count >= gridFrom);
  if (!grid || count < 1) return { mode: "list", wide: false, cols: 1 };
  const wide = options.wide ?? (breakout && count >= wideFrom);
  const cap = Math.max(1, wide ? maxCols : Math.min(maxCols, options.inColumn ?? columnCap));
  return {
    mode: "grid",
    wide,
    cols: options.align ? cap : wide ? Math.min(count, cap) : balanced(count, cap),
  };
}

function rowCap(options: CollectionOptions = {}): number {
  return Math.max(
    1,
    Math.min(columnCap, options.maxCols ?? columnCap, options.inColumn ?? columnCap),
  );
}

export function rowLines(count: number, options: CollectionOptions = {}): number[] {
  if (count < 1) return [];
  const lines = Math.ceil(count / rowCap(options));
  const least = Math.floor(count / lines);
  const longer = count - least * lines;
  return Array.from({ length: lines }, (_, line) => (line < longer ? least + 1 : least)).flatMap(
    (n) => Array.from({ length: n }, () => n),
  );
}

export function sharedWidth(
  groups: readonly { count: number; options: CollectionOptions }[],
): CollectionOptions[] {
  const wide = groups.some((g) => collectionLayout(g.count, g.options).wide);
  return groups.map((g) =>
    wide && collectionLayout(g.count, g.options).mode === "grid"
      ? { ...g.options, wide: g.options.wide ?? true, align: g.options.align ?? true }
      : g.options,
  );
}

export const ultraBreakout =
  "[--breakout:min(100vw_-_2_*_var(--gutter),var(--container-ultra))] w-(--breakout) max-w-none mx-[calc(50%-var(--breakout)/2)]";

export type CollectionKind = "tiles" | "rows";

const gridGap: Record<CollectionKind, { class: string; length: string }> = {
  tiles: { class: "gap-4", length: "var(--spacing) * 4" },
  rows: { class: rowColumns, length: "var(--spacing-row-gap)" },
};

export interface CollectionProps extends BoxProps, CollectionOptions {
  kind?: CollectionKind;
  count: number;
}

export function Collection({
  as: Tag = "ul",
  kind = "tiles",
  count,
  layout,
  gridFrom,
  wideFrom,
  breakout,
  maxCols,
  inColumn,
  wide,
  align,
  min = "17rem",
  className,
  style,
  ...rest
}: CollectionProps) {
  const shape = collectionLayout(count, {
    layout,
    gridFrom,
    wideFrom,
    breakout,
    maxCols,
    inColumn,
    wide,
    align,
  });
  const wideGrid = shape.wide && kind === "tiles";
  const cols = kind === "rows" ? balanced(count, rowCap({ maxCols, inColumn })) : shape.cols;
  const gridStyle: CSSProperties | undefined =
    shape.mode !== "grid"
      ? undefined
      : kind === "rows"
        ? ({ "--row-cols": cols, "--row-min": `min(100%, ${min})` } as CSSProperties)
        : ({
            "--cols": cols,
            "--min": min,
            gridTemplateColumns: `repeat(auto-fill, minmax(max(min(100%, var(--min)), calc((100% - (var(--cols) - 1) * ${gridGap[kind].length}) / var(--cols))), 1fr))`,
          } as CSSProperties);
  return (
    <Tag
      data-collection={shape.mode}
      data-collection-cols={shape.mode === "grid" ? cols : undefined}
      data-width={wideGrid ? "ultra" : undefined}
      className={cx(
        "m-0 list-none p-0",
        shape.mode !== "grid"
          ? "flex flex-col"
          : kind === "rows"
            ? gridGap.rows.class
            : cx("grid", gridGap.tiles.class),
        kind === "rows" && rowBleed,
        // The mx-* in ultraBreakout wins over the m-0 above because Tailwind writes margin
        // before margin-inline.
        wideGrid && ultraBreakout,
        className,
      )}
      style={{ ...gridStyle, ...style }}
      {...rest}
    />
  );
}
