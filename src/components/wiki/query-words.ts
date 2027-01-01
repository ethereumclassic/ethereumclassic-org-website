import { relationByInverse, relationByName } from "../../graph/relations";
import { fill } from "../../i18n/format";
import { capitalise, relationLabel, type Ui, valueLabel } from "../../i18n/ui";
import type { Query } from "../../schemas/query";

export type QueryPart = { text: string } | { ref: string };

export function relationPhrase(name: string): string | undefined {
  const inverse = relationByInverse.get(name);
  if (inverse && inverse.name !== name) return inverse.label;
  const forward = relationByName.get(name);
  if (!forward) return undefined;
  return forward.name === forward.inverse ? forward.label : forward.inverseLabel;
}

export function lowerFirst(value: string): string {
  const [first = "", second = ""] = [...value];
  if (second && second === second.toUpperCase() && second !== second.toLowerCase()) return value;
  return first.toLowerCase() + value.slice(first.length);
}

function subject(t: Ui, query: Query): string {
  const q = t.infobox.query;
  const types = t.types as Record<string, [string, string]>;
  const records = t.records as Record<string, string>;
  const things = query.category
    ? (q.categories[query.category] ?? capitalise(valueLabel(t, "category", query.category)))
    : query.type
      ? (types[query.type]?.[1] ?? records[query.type] ?? query.type)
      : q.pages;
  if (!query.kind) return things;
  return capitalise(
    fill(q.kindOf, { kind: valueLabel(t, "kinds", query.kind), things: lowerFirst(things) }),
  );
}

export function queryWords(t: Ui, query: Query): QueryPart[] {
  const q = t.infobox.query;
  const phrases: QueryPart[][] = [[{ text: subject(t, query) }]];
  const label = query.relation ? relationPhrase(query.relation) : undefined;
  if (label && query.id) {
    const words = fill(q.relatedBy, { relation: lowerFirst(relationLabel(t, label)) });
    const [before = "", after = ""] = words.split("{target}");
    phrases.push([
      ...(before ? [{ text: before }] : []),
      { ref: query.id },
      ...(after ? [{ text: after }] : []),
    ]);
  }
  if (query.lifecycle) phrases.push([{ text: valueLabel(t, "lifecycle", query.lifecycle) }]);
  if (query.tag)
    phrases.push([{ text: fill(q.tagged, { tag: valueLabel(t, "tags", query.tag) }) }]);
  if (query.sort) {
    const sort = fill(q.sortedBy, { sort: valueLabel(t, "sort", query.sort) });
    phrases.push([
      { text: query.order === "desc" ? `${sort}${q.separator}${q.descending}` : sort },
    ]);
  }
  if (query.limit) phrases.push([{ text: fill(q.first, { n: String(query.limit) }) }]);
  return phrases.flatMap((parts, i) => (i === 0 ? parts : [{ text: q.separator }, ...parts]));
}
