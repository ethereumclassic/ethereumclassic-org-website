import { EntityRow, RowList } from "../ui/primitives";

export interface ListItem {
  key: string;
  kind: string;
  title: string;
  url: string;
  date?: string;
  summary?: string;
  stub: boolean;
}

export function EntityList({ items, query }: { items: ListItem[]; query: string }) {
  return (
    <RowList className="entity-list not-prose my-v-6" data-directive="list" data-query={query}>
      {items.map((item) => (
        <EntityRow
          key={item.key}
          size="dense"
          title={item.title}
          href={item.url}
          stub={item.stub}
          date={item.date}
          summary={item.summary}
          lines="full"
          hooks={{ "data-kind": item.kind }}
        />
      ))}
    </RowList>
  );
}
