import type { ReactNode } from "react";
import { Mark } from "../layout/Mark";
import {
  cardRule,
  cx,
  type EntityRowProps,
  type Hooks,
  linkTitle,
  Meta,
  rowCover,
  rowText,
  tileClass,
  tileTitle,
} from "./primitives";
import { stripLeadingTitle } from "./text";

export interface CardImage {
  src: string;
  srcset?: string;
  width: number;
  height: number;
}

export type CardRule = "accent" | "amber" | "strong";

export interface CardProps
  extends Pick<
    EntityRowProps,
    "title" | "href" | "date" | "label" | "summary" | "aside" | "external"
  > {
  series?: string;
  lines?: 2 | 3 | 4;
  image?: CardImage;
  sizes?: string;
  thumb?: ReactNode;
  placeholder?: boolean;
  rule?: CardRule;
  raised?: boolean;
  asideHref?: string;
  hooks?: Hooks;
}

const clamp = { 2: "line-clamp-2", 3: "line-clamp-3", 4: "line-clamp-4" } as const;

export function Card({
  title,
  series,
  href,
  date,
  label,
  summary,
  aside,
  asideHref,
  external,
  lines = 3,
  image,
  sizes,
  thumb,
  placeholder,
  rule,
  raised,
  hooks,
}: CardProps) {
  return (
    <li
      data-card=""
      data-card-rule={rule}
      className={cx(
        "relative m-0 flex flex-col overflow-hidden",
        tileClass({
          tone: rule === "accent" ? "featured" : raised ? "raised" : "plain",
          ruled: Boolean(rule),
        }),
        rule ? cardRule[rule] : null,
      )}
      {...hooks}
    >
      {image || thumb || placeholder ? (
        <div
          data-card-thumb=""
          data-no-image={image || thumb ? undefined : ""}
          className="grid aspect-video place-items-center overflow-hidden border-b border-line bg-accent-wash"
        >
          {image ? (
            <img
              src={image.src}
              srcSet={image.srcset}
              sizes={image.srcset ? sizes : undefined}
              alt=""
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              className="size-full rounded-none object-cover"
            />
          ) : (
            (thumb ?? <Mark className="h-1/3 w-auto text-accent-line" />)
          )}
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-stack-lg px-4 py-tile-y">
        {series ? (
          <p data-card-series="" className="m-0 line-clamp-2 text-meta text-head">
            {series}
          </p>
        ) : null}
        <a
          data-card-title=""
          href={href}
          rel={external ? "noopener" : undefined}
          className={cx(
            "line-clamp-3",
            tileTitle,
            linkTitle,
            rowCover,
            external && !aside && "arrow-after",
          )}
        >
          {title}
        </a>
        {summary ? (
          <p data-card-summary="" className={cx("m-0", rowText.comfortable.summary, clamp[lines])}>
            <bdi>{stripLeadingTitle(summary, title)}</bdi>
          </p>
        ) : null}
      </div>
      {date || aside || label ? (
        <div className="border-t border-line px-4 py-line-y">
          <Meta spread>
            {date ? (
              <time data-card-date="" dateTime={date} className="flex-none">
                {date}
              </time>
            ) : null}
            {label ? (
              <span data-card-label="" className="flex-none">
                {label}
              </span>
            ) : null}
            {aside ? (
              <span className="ms-auto flex min-w-0 items-baseline">
                {asideHref ? (
                  <a
                    data-card-aside=""
                    href={asideHref}
                    rel="noopener"
                    className="relative min-w-0 truncate text-end"
                  >
                    {aside}
                  </a>
                ) : (
                  <span data-card-aside="" className="min-w-0 truncate text-end">
                    {aside}
                  </span>
                )}
                {external ? <span aria-hidden="true" className="arrow-after flex-none" /> : null}
              </span>
            ) : null}
          </Meta>
        </div>
      ) : null}
    </li>
  );
}
