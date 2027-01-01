import type { LinkItem } from "./items";

export function ItemLink({ item }: { item: LinkItem }) {
  const link = (
    <a
      href={item.url}
      data-stub={item.stub ? "" : undefined}
      rel={item.external ? "noopener" : undefined}
    >
      {item.title}
    </a>
  );
  if (!item.lifecycle) return link;
  return (
    <>
      {link} <small data-lifecycle={item.lifecycle.status}>{item.lifecycle.label}</small>
    </>
  );
}
