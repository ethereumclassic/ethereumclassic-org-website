import { commaList, cx } from "../ui/primitives";

export interface InlineListItem {
  title: string;
  url: string;
  stub?: boolean;
}

export function InlineList({ items }: { items: readonly InlineListItem[] }) {
  return (
    <ul
      data-inline-list=""
      className={cx("m-0 list-none p-0 text-ui/[1.7] [&>li+li]:before:text-dim", commaList)}
    >
      {items.map((item) => (
        <li key={item.url} className="m-0 inline">
          <a href={item.url} data-stub={item.stub ? "" : undefined}>
            {item.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
