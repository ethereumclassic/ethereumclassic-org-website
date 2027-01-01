import { CategoryIcon } from "../ui/CategoryIcon";
import {
  Collection,
  type CollectionOptions,
  cx,
  EntityRow,
  groupTitle,
  RowList,
  rowLines,
  tileClass,
  tileTitle,
} from "../ui/primitives";
import type { SectionDisplay } from "./hub-layout";
import { ItemLink } from "./ItemLink";
import { InlineMarkdown } from "./inline-markdown";
import type { LinkItem } from "./items";
import { ProjectCard, ProjectName } from "./ProjectCard";
import type { ProjectCardProps } from "./project-card";

export interface ItemListProps {
  items: LinkItem[];
  dates?: boolean;
  summaries?: boolean;
  labels?: (item: LinkItem) => string | undefined;
  empty?: string;
  cards?: Record<string, ProjectCardProps>;
  display?: SectionDisplay;
  collection?: CollectionOptions & { min?: string };
  full?: boolean;
  className?: string;
}

export { ItemLink };

function LinkTile({ item }: { item: LinkItem }) {
  return (
    <li data-kind={item.kind} data-subkind={item.subkind} data-tile="" className="m-0 flex">
      <a
        href={item.url}
        rel={item.external ? "noopener" : undefined}
        data-stub={item.stub ? "" : undefined}
        className={cx(
          tileClass({ pad: item.icon ? "md" : "sm" }),
          "group flex w-full flex-col gap-v-1 no-underline",
        )}
      >
        {item.icon ? (
          <span className="mb-v-2 text-h2 leading-none text-accent">
            <CategoryIcon name={item.icon} />
          </span>
        ) : null}
        <span
          data-row-title=""
          className={cx(tileTitle, groupTitle, item.external && "arrow-after")}
        >
          {item.title}
        </span>
        {item.summary ? (
          <span
            data-row-summary=""
            className={cx(item.icon ? "line-clamp-4" : "line-clamp-2", "text-small text-dim")}
          >
            {item.summary}
          </span>
        ) : null}
      </a>
    </li>
  );
}

export function ItemList({
  items,
  dates,
  summaries,
  labels,
  empty,
  cards,
  display = "rows",
  collection,
  full,
  className,
}: ItemListProps) {
  if (items.length === 0)
    return empty ? (
      <p data-empty-state="" className="my-v-6 text-dim">
        {empty}
      </p>
    ) : null;
  if (display !== "rows") {
    const lines = display === "tiles" ? [] : rowLines(items.length, collection);
    return (
      <Collection
        count={items.length}
        {...collection}
        kind={display === "tiles" ? "tiles" : "rows"}
        data-listing-rows=""
        data-display={display}
        className={className}
      >
        {items.map((item, i) => {
          const card = cards?.[item.key];
          if (card && display === "names")
            return <ProjectName key={item.key} card={card} line={lines[i]} />;
          if (card && display === "cards")
            return <ProjectCard key={item.key} card={card} full={full} line={lines[i]} />;
          return <LinkTile key={item.key} item={item} />;
        })}
      </Collection>
    );
  }
  return (
    <RowList className={className}>
      {items.map((item) => {
        const card = cards?.[item.key];
        if (card) return <ProjectCard key={item.key} card={card} />;
        return (
          <EntityRow
            key={item.key}
            title={item.title}
            href={item.url}
            date={dates ? item.date : undefined}
            label={labels?.(item)}
            external={item.external}
            stub={item.stub}
            summaryNode={
              summaries && item.summary ? <InlineMarkdown text={item.summary} /> : undefined
            }
            popular={item.popular}
            hooks={{ "data-kind": item.kind, "data-subkind": item.subkind }}
          />
        );
      })}
    </RowList>
  );
}
