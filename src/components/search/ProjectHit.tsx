import type { ElementType } from "react";
import { type ChipItem, cx, EntityRow, rowText } from "../ui/primitives";
import { type HitLook, hitLook } from "./hit-look";
import { excerptClamp, HitExcerpt, HitLabel } from "./hit-parts";
import { MarkedTitle } from "./MarkedTitle";
import type { HitCard, SearchHit } from "./search-model";

export function ProjectHit({
  hit,
  card,
  label,
  look = hitLook.page,
  query,
  item: Item = "li",
  itemProps,
}: {
  hit: SearchHit;
  card: HitCard;
  label?: string;
  look?: HitLook;
  query?: string;
  item?: ElementType;
  itemProps?: Record<string, unknown>;
}) {
  const size = look.size;
  const marked = /<mark>/.test(hit.excerpt);
  const facts = [card.categories.join(", "), card.platforms.join(", ")].filter(Boolean);
  const chips: ChipItem[] = card.lifecycle ? [{ label: card.lifecycle, tone: "caution" }] : [];
  return (
    <EntityRow
      as={Item}
      itemProps={itemProps}
      size={size}
      hooks={{ "data-search-hit": hit.type, "data-card": "project", "data-compact": "" }}
      icon={card.icon}
      monogram={card.monogram}
      iconBackground={card.iconBackground}
      title={hit.title}
      titleNode={<MarkedTitle title={hit.title} query={query} />}
      href={hit.url}
      popular={card.popular}
      chips={chips}
      marks
      trail={label ? <HitLabel label="type">{label}</HitLabel> : undefined}
    >
      {marked || !card.summary ? (
        hit.excerpt ? (
          <HitExcerpt html={hit.excerpt} size={size} />
        ) : null
      ) : (
        <p
          data-summary=""
          className={cx("m-0", rowText[size].summary, excerptClamp[size])}
          dir="auto"
        >
          {card.summary}
        </p>
      )}
      {facts.length > 0 ? (
        <p data-card-facts="" className={cx("m-0", rowText[size].extra)}>
          {facts.join(" · ")}
        </p>
      ) : null}
    </EntityRow>
  );
}
