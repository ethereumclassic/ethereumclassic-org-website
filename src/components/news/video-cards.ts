import { thumbSizes } from "../../images/thumb";
import type { NewsEntry } from "../../layouts/news-data";
import type { CardProps } from "../ui/Card";

export function videoCardProps(e: NewsEntry, featured = false): CardProps {
  return {
    href: e.item.url,
    title: e.item.title,
    date: e.item.date,
    aside: e.aside,
    asideHref: e.asideUrl,
    image: e.thumbnail,
    sizes: thumbSizes,
    placeholder: true,
    rule: featured ? "accent" : undefined,
    hooks: { "data-kind": e.item.kind },
  };
}
