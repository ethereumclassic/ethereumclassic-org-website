// The title link must stay a direct child of the row, which the dropdown's arrow keys walk.

import { type ElementType, Fragment } from "react";
import { ChevronRightIcon } from "../ui/Icons";
import { cx, EntityRow, type EntityRowSize, entityRowLead, rowText } from "../ui/primitives";
import type { HitLook } from "./hit-look";
import { HitExcerpt, HitLabel, metaSmall } from "./hit-parts";
import { KindGlyph } from "./KindGlyph";
import { MarkedTitle } from "./MarkedTitle";
import { ProjectHit } from "./ProjectHit";
import type { SearchHit } from "./search-model";
import type { SearchStrings } from "./search-types";

export function Hit({
  hit,
  query,
  strings,
  look,
  path,
  item: Item = "li",
  itemProps,
}: {
  hit: SearchHit;
  query?: string;
  strings: SearchStrings;
  look: HitLook;
  path?: boolean;
  item?: ElementType;
  itemProps?: Record<string, unknown>;
}) {
  const label =
    hit.kind === "opinion" ? strings.types.opinion : (strings.types[hit.type] ?? undefined);
  if (hit.card) {
    return (
      <ProjectHit
        hit={hit}
        card={hit.card}
        label={label}
        look={look}
        query={query}
        item={Item}
        itemProps={itemProps}
      />
    );
  }
  return (
    <EntityRow
      as={Item}
      itemProps={itemProps}
      size={look.size}
      hooks={{ "data-search-hit": hit.type, "data-kind": hit.kind }}
      lead={<KindGlyph type={hit.type} size={entityRowLead[look.size]} />}
      title={hit.title}
      titleNode={<MarkedTitle title={hit.title} query={query} />}
      href={hit.url}
      external={hit.external}
      marks
      trail={
        label ? (
          <HitLabel label={hit.kind === "opinion" ? "opinion" : "type"}>{label}</HitLabel>
        ) : undefined
      }
      date={hit.date}
      meta={
        hit.source
          ? [
              <small key="source" data-hit-meta="" dir="auto" className={metaSmall}>
                {hit.source}
              </small>,
            ]
          : undefined
      }
    >
      {hit.excerpt ? <HitExcerpt html={hit.excerpt} size={look.size} /> : null}
      {path ? <HitPath url={hit.url} size={look.size} /> : null}
    </EntityRow>
  );
}

function HitPath({ url, size }: { url: string; size: EntityRowSize }) {
  const steps = shownPath(url).split("/").filter(Boolean);
  return (
    <p
      data-hit-path=""
      dir="ltr"
      className={cx("m-0 truncate text-start font-mono rtl:text-end", rowText[size].extra)}
    >
      {steps.map((step, i) => (
        <Fragment key={steps.slice(0, i + 1).join("/")}>
          {i > 0 ? <ChevronRightIcon flip={false} className="mx-1 text-dim" /> : null}
          <span className={i === steps.length - 1 ? "text-copy" : undefined}>{step}</span>
        </Fragment>
      ))}
    </p>
  );
}

export function shownPath(url: string): string {
  try {
    const u = new URL(url, "https://ethereumclassic.org");
    const path = decodeURI(u.pathname);
    return url.startsWith("/")
      ? path
      : `${u.host.replace(/^www\./, "")}${path === "/" ? "" : path}`;
  } catch {
    return url;
  }
}
