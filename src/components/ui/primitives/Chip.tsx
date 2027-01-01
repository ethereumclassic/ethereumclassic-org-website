import type { ReactNode } from "react";
import { fill } from "../../../i18n/format";
import { StarIcon } from "../Icons";
import { cx, type Hooks } from "./cx";
import { headOnWash } from "./looks";

export const chipTones = ["positive", "caution"] as const;
export type ChipTone = (typeof chipTones)[number];

export const chipShapes = ["tag", "pill", "box"] as const;
export type ChipShape = (typeof chipShapes)[number];

const toneClass = {
  none: "border-line text-dim",
  positive: cx("border-accent-line text-accent", headOnWash),
  caution: cx("border-amber-line text-amber", headOnWash),
} as const;

const shapeClass: Record<ChipShape, string> = {
  tag: "rounded-sm px-2 py-v-0.5 text-kicker/[1.4]",
  pill: "rounded-pill px-3 py-v-0.75 text-small",
  box: "rounded-sm px-3 py-v-0.75 text-small",
};

const selectedClass = "border-accent bg-accent-wash text-head forced-colors:border-[Highlight]";

const hoverClass = {
  link: "hover:border-accent-line hover:text-head",
  fold: "fold-hover:border-accent-line fold-hover:text-head fold-open:border-accent-line fold-open:text-head",
} as const;

export function chipClass(
  tone?: ChipTone,
  shape: ChipShape = "tag",
  link: boolean | "fold" = false,
  selected = false,
): string {
  return cx(
    "inline-flex items-center border font-sans font-normal whitespace-nowrap no-underline transition-colors",
    !selected && "forced-colors:border-[CanvasText]",
    shapeClass[shape],
    selected ? selectedClass : toneClass[tone ?? "none"],
    !selected && !tone && link && hoverClass[link === "fold" ? "fold" : "link"],
  );
}

export const chipToggle = (shape: ChipShape): string =>
  cx(
    chipClass(undefined, shape, true),
    "current:border-accent current:bg-accent-wash current:text-head forced-colors:current:border-[Highlight]",
  );
export const chipToggleClass = chipToggle("pill");

export interface ChipProps extends Hooks {
  tone?: ChipTone;
  shape?: ChipShape;
  href?: string;
  selected?: boolean;
  className?: string;
  children?: ReactNode;
}

export function Chip({ tone, shape, href, selected, className, children, ...hooks }: ChipProps) {
  return href ? (
    <a
      data-chip={tone ?? ""}
      href={href}
      {...hooks}
      className={cx(chipClass(tone, shape, true, selected), className)}
    >
      {children}
    </a>
  ) : (
    <span
      data-chip={tone ?? ""}
      {...hooks}
      className={cx(chipClass(tone, shape, false, selected), className)}
    >
      {children}
    </span>
  );
}

export interface ChipItem {
  label: string;
  tone?: ChipTone;
  href?: string;
  star?: boolean;
}

export interface ChipRowProps {
  chips: readonly ChipItem[];
  max?: number;
  more?: string;
  className?: string;
}

export function foldChips<T>(
  chips: readonly T[],
  max: number,
): { shown: readonly T[]; rest: readonly T[] } {
  const shown = chips.length > max ? chips.slice(0, max - 1) : chips;
  return { shown, rest: chips.slice(shown.length) };
}

export function ChipRow({ chips, max = 5, more = "+{n}", className }: ChipRowProps) {
  if (chips.length === 0) return null;
  const { shown, rest } = foldChips(chips, max);
  return (
    <ul
      data-chips=""
      data-pagefind-ignore=""
      className={cx("flex list-none flex-wrap gap-x-1.5 gap-v-1.5 p-0", className)}
    >
      {shown.map((chip) => (
        <li key={`${chip.label}-${chip.tone ?? ""}`} className="m-0 flex">
          <Chip tone={chip.tone} href={chip.href}>
            {chip.star ? <StarIcon className="me-1" /> : null}
            {chip.label}
          </Chip>
        </li>
      ))}
      {rest.length > 0 ? (
        <li className="m-0 flex">
          <span
            data-chip=""
            data-chips-more=""
            title={rest.map((c) => c.label).join(", ")}
            className={chipClass()}
          >
            {fill(more, { n: rest.length })}
          </span>
        </li>
      ) : null}
    </ul>
  );
}
