// The title link must stay a direct child of the row ([data-search-hit] > a), which the search
// keyboard walk and its tests select, unless `heading` wraps it.

import { type ElementType, Fragment, isValidElement, type ReactNode } from "react";
import type { IconBackground } from "../../../schemas/fields";
import { stripLeadingTitle } from "../text";
import { type ChipItem, ChipRow } from "./Chip";
import { cx, type Hooks } from "./cx";
import { type IconImage, IconTile } from "./IconTile";
import { markHighlight, rowPartLinks, stubTitle } from "./looks";
import { Meta } from "./Meta";
import type { SquareSize } from "./Square";

export const entityRowSizes = ["comfortable", "dense"] as const;
export type EntityRowSize = (typeof entityRowSizes)[number];

export const rowText = {
  comfortable: {
    title: "text-ui font-medium",
    meta: "mt-stack text-meta text-dim",
    summary: "mt-stack text-small text-dim",
    chips: "mt-stack-lg",
    extra: "mt-stack-lg text-meta text-dim",
  },
  dense: {
    title: "text-small/[1.4] font-medium",
    meta: "mt-stack text-meta text-dim",
    summary: "mt-stack text-meta text-dim",
    chips: "mt-stack-lg",
    extra: "mt-stack text-kicker text-dim",
  },
} as const satisfies Record<
  EntityRowSize,
  { title: string; meta: string; summary: string; chips: string; extra: string }
>;

export const entityRowLead: Record<EntityRowSize, SquareSize> = { comfortable: "lg", dense: "sm" };

const thumbWidth: Record<EntityRowSize, string> = { comfortable: "w-24", dense: "w-16" };

const framePad: Record<EntityRowSize, string> = {
  comfortable: "py-row-y gap-x-4",
  dense: "py-row-y-dense gap-x-3",
};

type Columns = "main" | "lead" | "trail" | "both";

const template: Record<Columns, string> = {
  main: "grid-cols-[minmax(0,1fr)]",
  lead: "grid-cols-[auto_minmax(0,1fr)]",
  trail: "grid-cols-[minmax(0,1fr)_auto]",
  both: "grid-cols-[auto_minmax(0,1fr)_auto]",
};

const mainColumn = { lead: "col-start-2", none: "col-start-1" } as const;

const wide = "-col-end-1";

const trailColumn = { lead: "col-start-3", none: "col-start-2" } as const;

const span: Record<number, string> = {
  1: "row-span-1",
  2: "row-span-2",
  3: "row-span-3",
  4: "row-span-4",
  5: "row-span-5",
};

const titleClamp = { 1: "truncate", 2: "line-clamp-2", 3: "line-clamp-3" } as const;
const summaryClamp = { 1: "line-clamp-1", 2: "line-clamp-2", 3: "line-clamp-3", full: "" } as const;

export interface RowThumb {
  src: string;
  srcset?: string;
  width: number;
  height: number;
}

export interface EntityRowProps {
  title: string;
  titleNode?: ReactNode;
  href: string;
  external?: boolean;
  stub?: boolean;
  retired?: boolean;
  lang?: string;
  heading?: 2 | 3;
  titleLines?: 1 | 2 | 3;
  size?: EntityRowSize;
  lead?: ReactNode;
  icon?: IconImage & { alt?: string };
  monogram?: string;
  iconBackground?: IconBackground;
  thumb?: RowThumb;
  label?: ReactNode;
  date?: string;
  meta?: readonly ReactNode[];
  aside?: ReactNode;
  summary?: string;
  summaryNode?: ReactNode;
  lines?: 1 | 2 | 3 | "full";
  chips?: readonly ChipItem[];
  more?: string;
  children?: ReactNode;
  trail?: ReactNode;
  popular?: string;
  featured?: boolean;
  marks?: boolean;
  as?: ElementType;
  itemProps?: Record<string, unknown>;
  hooks?: Hooks;
  className?: string;
}

export function entityRowClass(
  size: EntityRowSize = "comfortable",
  parts: { lead?: boolean; trail?: boolean } = {},
): string {
  return cx(
    "entity-row",
    framePad[size],
    template[columns(Boolean(parts.lead), Boolean(parts.trail))],
  );
}

function columns(lead: boolean, trail: boolean): Columns {
  return lead && trail ? "both" : lead ? "lead" : trail ? "trail" : "main";
}

function withPopular(popular: string | undefined, chips: readonly ChipItem[] = []) {
  return popular ? [{ label: popular, tone: "positive" as const, star: true }, ...chips] : chips;
}

function metaPart(node: ReactNode, key: string): ReactNode {
  return isValidElement(node) ? (
    <Fragment key={key}>{node}</Fragment>
  ) : (
    <span key={key}>{node}</span>
  );
}

const present = (node: ReactNode): boolean =>
  node !== null && node !== undefined && node !== false && node !== "";

export function EntityRow(props: EntityRowProps) {
  const {
    title,
    href,
    size = "comfortable",
    lines = 1,
    as: Tag = "li",
    itemProps,
    hooks,
    className,
  } = props;
  const text = rowText[size];
  const leadNode =
    props.lead ??
    (props.thumb ? (
      <img
        src={props.thumb.src}
        srcSet={props.thumb.srcset}
        width={props.thumb.width}
        height={props.thumb.height}
        alt=""
        loading="lazy"
        decoding="async"
        className={cx("aspect-video rounded-sm object-cover", thumbWidth[size])}
      />
    ) : props.icon || props.monogram ? (
      <IconTile
        size={entityRowLead[size]}
        image={props.icon}
        monogram={props.monogram}
        background={props.iconBackground}
        alt={props.icon?.alt}
        data-row-icon=""
      />
    ) : null);
  const hasLead = present(leadNode);
  const hasTrail = present(props.trail);
  const main = mainColumn[hasLead ? "lead" : "none"];

  const metaParts = [
    present(props.label) ? (
      <span key="label" data-row-label="" data-pagefind-ignore="">
        {props.label}
      </span>
    ) : null,
    props.date ? (
      <time key="date" data-row-date="" dateTime={props.date}>
        {props.date}
      </time>
    ) : null,
    ...(props.meta ?? []).filter(present).map((node, i) => metaPart(node, `meta-${i}`)),
    present(props.aside) ? metaPart(props.aside, "aside") : null,
  ].filter(present);
  const hasSummary = present(props.summaryNode) || Boolean(props.summary);
  const chips = withPopular(props.popular, props.chips);
  const hasChildren = present(props.children);
  const lineCount =
    1 +
    Number(metaParts.length > 0) +
    Number(hasSummary) +
    Number(chips.length > 0) +
    Number(hasChildren);
  const rows = span[lineCount];
  const single = lineCount === 1;
  const titleText = single ? rowText.comfortable.title : text.title;
  const cross = single ? "self-center" : "self-start";

  const link = (
    <a
      data-row-title=""
      href={href}
      rel={props.external ? "noopener" : undefined}
      data-stub={props.stub ? "" : undefined}
      lang={props.lang}
      title={props.titleLines ? title : undefined}
      className={cx(
        "row-title",
        props.retired ? "text-dim" : "text-head",
        !props.heading &&
          cx(main, titleText, single && cross, props.titleLines && titleClamp[props.titleLines]),
        props.external && "arrow-after",
        props.stub && stubTitle,
      )}
    >
      {/* Isolated so a Latin name on a right-to-left page keeps its own order while the link
         stays on the page's start edge. */}
      <bdi>{props.titleNode ?? title}</bdi>
    </a>
  );
  const Heading = props.heading === 3 ? "h3" : "h2";

  return (
    <Tag
      {...itemProps}
      {...hooks}
      data-listing-row=""
      data-popular={props.featured || props.popular ? "" : undefined}
      className={cx(
        "group/row entity-row entity-row-link",
        framePad[size],
        template[columns(hasLead, hasTrail)],
        props.marks && markHighlight,
        className,
      )}
    >
      {hasLead ? (
        <span data-row-lead="" className={cx("col-start-1 row-start-1 flex", cross, rows)}>
          {leadNode}
        </span>
      ) : null}
      {props.heading ? (
        <Heading
          className={cx(
            main,
            "m-0 font-sans tracking-[normal]",
            titleText,
            single && cross,
            props.titleLines && titleClamp[props.titleLines],
          )}
        >
          {link}
        </Heading>
      ) : (
        link
      )}
      {metaParts.length > 0 ? (
        <Meta as="p" data-row-meta="" className={cx(main, "m-0", text.meta, rowPartLinks)}>
          {metaParts}
        </Meta>
      ) : null}
      {hasSummary ? (
        <p
          data-row-summary=""
          className={cx(main, wide, "m-0", text.summary, summaryClamp[lines], rowPartLinks)}
        >
          {/* Isolated, so an English summary on a right-to-left page keeps its full stop at its
             own end. */}
          <bdi>{props.summaryNode ?? stripLeadingTitle(props.summary ?? "", title)}</bdi>
        </p>
      ) : null}
      {chips.length > 0 ? (
        <ChipRow
          chips={chips}
          more={props.more}
          className={cx(main, wide, "mb-0", text.chips, rowPartLinks)}
        />
      ) : null}
      {hasChildren ? (
        <div data-row-extra="" className={cx(main, wide, "min-w-0", rowPartLinks)}>
          {props.children}
        </div>
      ) : null}
      {hasTrail ? (
        <span
          data-row-aside=""
          className={cx(
            trailColumn[hasLead ? "lead" : "none"],
            "row-start-1 flex",
            cross,
            rowPartLinks,
          )}
        >
          {props.trail}
        </span>
      ) : null}
    </Tag>
  );
}
