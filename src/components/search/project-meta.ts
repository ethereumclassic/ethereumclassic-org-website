import type { QueryItem } from "../../graph/query";
import { capitalise, ui, valueLabel } from "../../i18n/ui";
import { fitImage } from "../ui/primitives";
import { linkItem } from "../wiki/items";
import { type ProjectCardProps, projectCardFrom } from "../wiki/project-card";
import { metaListSeparator } from "./search-model";

export const searchIconSize = 32;

export function projectSearchMeta(card: ProjectCardProps): Record<string, string> {
  const t = ui(card.locale);
  const list = (field: string, values: string[]) =>
    values.map((v) => valueLabel(t, field, v)).join(metaListSeparator);
  const meta: Record<string, string> = {};
  if (card.icon) {
    const { width, height } = fitImage(card.icon, searchIconSize);
    meta.icon = card.icon.src;
    meta.icon_size = `${width}x${height}`;
    if (card.iconBackground) meta.icon_plate = card.iconBackground;
  } else {
    meta.monogram = card.monogram;
  }
  if (card.categories.length) meta.categories = list("category", card.categories);
  if (card.platforms.length) meta.platforms = list("platform", card.platforms);
  if (card.lifecycle) meta.lifecycle = capitalise(valueLabel(t, "lifecycle", card.lifecycle));
  if (card.item.popular) meta.popular = card.item.popular;
  if (card.item.summary) meta.summary = card.item.summary;
  return meta;
}

export function searchCardFor(item: QueryItem): Record<string, string> | undefined {
  if (item.node.kind !== "project") return undefined;
  const link = linkItem(item.node, item.title, item.url, item.locale);
  const data = item.entry.data as Parameters<typeof projectCardFrom>[1];
  return projectSearchMeta(projectCardFrom(link, data, item.locale));
}
