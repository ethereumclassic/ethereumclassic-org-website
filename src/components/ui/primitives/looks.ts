// Write every class out in full so Tailwind sees it.

import { cx } from "./cx";
import { focusRing } from "./focus";

export const linkTitle = "text-head no-underline transition-colors hover:text-accent";

export const groupTitle = "text-head transition-colors group-hover:text-accent";

export const tileTitle = "font-serif text-dek/[1.25] font-medium";

export const groupMark = "text-dim transition-colors group-hover:text-accent";

export const linkQuiet =
  "text-copy no-underline transition-colors hover:text-accent current:text-head";

export const linkAccent = "text-accent no-underline hover:underline";

export const linkNav = "link-nav";

export const linkInline = "link-inline";

export const linkClaim = "link-claim";

export const currentBelow =
  "border-b-mark border-transparent forced-colors:border-[Canvas] current:border-accent current:text-head forced-colors:current:border-[Highlight]";

export const currentStart = "current-start";

export const frame = "rounded-md border border-line";

export const insetEdge = "rounded-md border border-inset-line";
export const insetFrame = `${insetEdge} bg-inset`;

export const tileHover = "transition-colors hover:border-accent-line";

export const tileHoverRuled =
  "transition-colors hover:border-y-accent-line hover:border-e-accent-line";

export const groupTileHover = "transition-colors group-hover:border-accent-line";

export const featured = "border-accent-line bg-accent-wash";

export const cardRule = {
  accent: "border-s-strong border-s-accent",
  amber: "border-s-strong border-s-amber",
  strong: "border-s-strong border-s-line-strong",
} as const;

export const blackGround = "[--ink:var(--black)] light:[--ink:var(--white)]";

export const cellHover = "transition-colors hover:bg-deep";

export const railLink = cx("-ms-hairline py-line-y-sm text-small/[1.4]", linkNav, currentStart);

export const menuLink = "menu-link";

export type TileTone = "plain" | "raised" | "featured";
export type TilePad = "none" | "sm" | "md";

const tileTone: Record<TileTone, string> = {
  plain: "border-line bg-alt",
  raised: "border-line bg-deep",
  featured,
};

const tilePad: Record<TilePad, string> = {
  none: "",
  sm: "px-4 py-tile-y-sm",
  md: "px-4 py-tile-y",
};

export interface TileLook {
  tone?: TileTone;
  ruled?: boolean;
  link?: boolean;
  pad?: TilePad;
}

export function tileClass({
  tone = "plain",
  ruled = false,
  link = true,
  pad = "none",
}: TileLook = {}): string {
  return cx(
    "rounded-md border",
    tileTone[tone],
    link && (ruled ? tileHoverRuled : tileHover),
    tilePad[pad],
  );
}

export const rowRule = "border-t border-line";

export const rowBleed = "-mx-row-inset";

export const rowGridGap = "gap-x-row-gap gap-y-0";

export const rowColumns = cx(
  "flex flex-wrap *:min-w-0 *:grow",
  "*:basis-[max(var(--row-min),(100%-(var(--row-n,var(--row-cols))-1)*var(--spacing-row-gap))/var(--row-n,var(--row-cols))-0.5px)]",
  rowGridGap,
);

/**
 * Green and amber text on a washed row fall under AA contrast in light mode, so they turn to the
 * head colour there.
 */
export const headOnWash =
  "in-data-popular:text-head group-has-[[data-row-title]:focus-visible]/row:text-head";

export const rowLeadHover =
  "transition-colors group-hover/row:border-accent-line group-hover/row:text-accent group-has-[[data-row-title]:focus-visible]/row:border-accent-line group-has-[[data-row-title]:focus-visible]/row:text-accent";

export const rowCover = "row-cover";

/**
 * Lifts links, buttons and folds over the title's row-wide cover so they stay clickable, leaving
 * plain text under it so a click there opens the row.
 */
export const rowPartLinks = "row-part-links";

export const stubTitle =
  "in-data-stub-dotted:text-dim in-data-stub-dotted:underline in-data-stub-dotted:decoration-dim in-data-stub-dotted:decoration-dotted in-data-stub-dotted:decoration-hairline";

export const markHighlight = cx(
  "[&_mark]:bg-transparent [&_mark]:text-head [&_mark]:shadow-[inset_0_-0.42em_0_var(--color-accent-wash)]",
  "forced-colors:[&_mark]:bg-[Mark] forced-colors:[&_mark]:text-[MarkText]",
);

export const footRule = "foot-rule";

export const glass = "bg-ink-glass backdrop-blur-sm";

export const glassBar = "bg-alt-glass backdrop-blur-md";

export const disclosureSummary = cx(
  "inline-flex cursor-pointer list-none items-center gap-1.5 text-dim transition-colors hover:text-head fold-open:text-head [&::-webkit-details-marker]:hidden",
  focusRing,
);

export const disclosureChevron =
  "transition-transform fold-open:rotate-180 motion-reduce:transition-none";

export const disclosureInline = cx(
  "inline cursor-pointer list-none [&::-webkit-details-marker]:hidden",
  linkQuiet,
  focusRing,
);

export const disabledLook = "disabled-look";
