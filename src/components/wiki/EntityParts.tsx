import { cx, rowRule } from "../ui/primitives";
import { ItemLink } from "./ItemLink";
import type { RelationGroupProps, SourceProps } from "./items";

export const sectionHeading = cx(
  "mb-v-3",
  "[[data-page-body]>section:first-child>&:first-child]:mt-0",
  "[[data-page-body]>section:first-child>:first-child>&:first-child]:mt-0",
);

export const sectionDescription = "mt-0 mb-v-4 max-w-measure text-small/[1.55] text-dim";

const dateClass = "ms-1 font-mono text-meta text-dim";

export function Relations({ title, groups }: { title: string; groups: RelationGroupProps[] }) {
  const shown = groups.filter((g) => g.items.length > 0);
  if (shown.length === 0) return null;
  return (
    <section data-section="relations">
      <h2 className={sectionHeading}>{title}</h2>
      <dl className="m-0">
        {shown.map((group) => (
          <div
            key={group.name}
            data-relation={group.name}
            className={cx("relative block py-line-y text-ui/[1.6] sm:ps-48", rowRule)}
          >
            <dt className="font-normal text-dim sm:absolute sm:start-0 sm:w-44">{group.label}</dt>
            {group.items.map((item) => (
              <dd
                key={item.key}
                className="m-0 inline [dd+&]:before:text-dim [dd+&]:before:content-[',_']"
              >
                <ItemLink item={item} />
                {item.date && !item.external && item.kind !== "fork" ? (
                  <time dateTime={item.date} className={dateClass}>
                    {" "}
                    {item.date}
                  </time>
                ) : null}
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Sources({ title, sources }: { title: string; sources: SourceProps[] }) {
  if (sources.length === 0) return null;
  return (
    <section id="page-sources" data-section="sources">
      <h2 className={sectionHeading}>{title}</h2>
      <ol className="m-0 list-decimal ps-8 text-small/[1.6] marker:font-mono marker:text-dim">
        {sources.map((source) => (
          <li key={source.url} className="my-v-1 wrap-anywhere">
            <a href={source.url} rel="noopener">
              {source.title ?? source.url}
            </a>
            {source.date ? (
              <time dateTime={source.date} className={dateClass}>
                {" "}
                {source.date}
              </time>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
