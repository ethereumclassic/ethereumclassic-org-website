import { metaListSeparator, queryKey } from "./search-model";

export interface SearchMetaProps {
  type: string;
  locale: string;
  kind?: string;
  date?: string;
  aliases?: readonly string[];
  keywords?: readonly string[];
  /**
   * Written as element text, which may hold commas. It is ignored for the index text while
   * Pagefind still reads the meta.
   */
  card?: Readonly<Record<string, string>>;
}

/** Commas split values in Pagefind's attribute syntax, so they go. */
const clean = (value: string) => value.replace(/,/g, " ").replace(/\s+/g, " ").trim();

export function SearchMeta({
  type,
  locale,
  kind,
  date,
  aliases = [],
  keywords = [],
  card,
}: SearchMetaProps) {
  const year = date?.match(/^\d{4}/)?.[0];
  const names = aliases.map(clean).filter(Boolean);
  const words = keywords.map(clean).filter(Boolean);
  const keys = [...new Set(words.map(queryKey))].filter(Boolean);
  return (
    <div hidden data-search-meta="">
      <span data-pagefind-filter={`type:${type}`} />
      <span data-pagefind-filter={`locale:${locale}`} />
      {kind ? <span data-pagefind-filter={`kind:${kind}`} /> : null}
      {year ? <span data-pagefind-filter={`year:${year}`} /> : null}
      {date ? <span data-pagefind-meta={`date:${date}`} /> : null}
      {names.length > 0 ? (
        <span data-pagefind-meta={`aliases:${names.join(metaListSeparator)}`} />
      ) : null}
      {keys.map((key) => (
        <span key={key} data-pagefind-filter={`keyword:${key}`} />
      ))}
      {words.length > 0 ? (
        <span data-pagefind-meta={`keywords:${words.join(metaListSeparator)}`} />
      ) : null}
      {card ? (
        <div data-pagefind-ignore="">
          {Object.entries(card).map(([key, value]) => (
            <span key={key} data-pagefind-meta={key}>
              {value}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
