import { type CSSProperties, useId } from "react";
import { InfoIcon } from "./Icons";
import { Button, cx, focusRing, type Hooks, kickerClass, linkTitle, Panel } from "./primitives";

export interface AttributionSource {
  name: string;
  href: string;
  external?: boolean;
  detail?: string;
}

export interface AttributionWords {
  heading: string;
  stale: string;
}

export interface AttributionProps extends Hooks {
  time?: string;
  timeText?: string;
  sources?: AttributionSource[];
  words: AttributionWords;
  lead?: string;
  note?: string;
  stale?: boolean;
  icon?: boolean;
  className?: string;
}

export const anchored = cx(
  "supports-[position-area:block-end]:mx-2 supports-[position-area:block-end]:mt-v-1 supports-[position-area:block-end]:mb-v-1",
  "supports-[position-area:block-end]:[position-area:block-end_span-inline-end]",
  "supports-[position-area:block-end]:[position-try-fallbacks:flip-inline,flip-block,flip-block_flip-inline]",
);

export function Attribution({
  time,
  timeText,
  sources = [],
  words,
  lead,
  note,
  stale = false,
  icon = false,
  className,
  ...hooks
}: AttributionProps) {
  const id = `attribution-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const anchor = `--${id}`;
  const date = time ? (
    <>
      <time dateTime={time} className="font-mono">
        {timeText}
      </time>
      {stale ? `, ${words.stale}` : null}
    </>
  ) : null;
  return (
    <div
      data-attribution=""
      data-stale={stale ? "" : undefined}
      className={cx(
        "flex flex-wrap items-baseline gap-x-2 gap-v-0.5 text-meta text-dim",
        className,
      )}
      {...hooks}
    >
      <Button
        variant="quiet"
        size="sm"
        data-attribution-control=""
        className={icon ? "-m-2 p-2" : undefined}
        title={icon ? undefined : words.heading}
        style={{ anchorName: anchor } as CSSProperties}
        {...({ popoverTarget: id } as object)}
      >
        {icon ? (
          <InfoIcon className="text-ui" />
        ) : (
          <span className="text-kicker/normal underline decoration-dim decoration-dotted decoration-hairline">
            {date}
          </span>
        )}
        <span className="sr-only">{words.heading}</span>
      </Button>
      <Panel
        variant="popover"
        native="auto"
        padding="md"
        text="small"
        id={id}
        data-attribution-list=""
        style={{ positionAnchor: anchor } as CSSProperties}
        className={cx("m-auto w-max max-w-[min(20rem,calc(100vw-2rem))] text-start", anchored)}
      >
        <p className={cx(kickerClass({ size: "micro", mono: true, tone: "dim" }), "mb-v-2")}>
          {words.heading}
        </p>
        {lead ? <p className="mb-v-2 text-kicker/normal text-dim">{lead}</p> : null}
        {sources.length > 0 ? (
          <ul className="m-0 flex list-none flex-col gap-v-2 p-0">
            {sources.map((source) => (
              <li key={`${source.href} ${source.name}`} className="m-0">
                <a
                  href={source.href}
                  rel={source.external ? "noopener" : undefined}
                  className={cx(
                    "font-medium",
                    linkTitle,
                    focusRing,
                    source.external && "arrow-after",
                  )}
                >
                  {source.name}
                </a>
                {source.detail ? (
                  <span className="block text-kicker/normal wrap-anywhere text-dim">
                    {source.detail}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
        {note ? (
          <p className={cx("mb-0 text-kicker/normal text-dim", sources.length > 0 && "mt-v-3")}>
            {note}
          </p>
        ) : null}
        {icon && date ? <p className="mt-v-3 mb-0 text-kicker/normal text-dim">{date}</p> : null}
      </Panel>
    </div>
  );
}
