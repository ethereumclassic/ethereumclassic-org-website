import { type IconImage, squarePx } from "../components/ui/primitives";
import { imageOf } from "../components/wiki/entity-image";
import { type LinkItem, queryLink } from "../components/wiki/items";
import type { KindPicture } from "../components/wiki/KindMark";
import { backlinks, type QueryItem } from "../graph/query";
import { listed } from "../graph/select";
import type { IconBackground } from "../schemas/fields";
import { savedAvatar } from "./credit-data";

export interface BacklinkRow extends LinkItem {
  picture?: KindPicture;
}

const widestLogo = 2.5;

function fitsSquare({ width, height }: IconImage): boolean {
  return !width || !height || Math.max(width / height, height / width) <= widestLogo;
}

async function pictureOf(item: QueryItem): Promise<KindPicture | undefined> {
  if (item.node.kind === "person") {
    const avatar = await savedAvatar({ person: item.node.id }, squarePx.xs);
    return avatar && { avatar };
  }
  const data = item.entry.data as { icon?: unknown; iconBackground?: IconBackground };
  const logo = imageOf(data.icon);
  return logo && fitsSquare(logo) ? { logo, background: data.iconBackground } : undefined;
}

export async function backlinkRows(key: string, locale: string): Promise<BacklinkRow[]> {
  const items = (await backlinks(key, { locale })).filter((item) => listed(item.node));
  return Promise.all(
    items.map(async (item) => {
      const picture = await pictureOf(item);
      return { ...queryLink(item), ...(picture ? { picture } : {}) };
    }),
  );
}
