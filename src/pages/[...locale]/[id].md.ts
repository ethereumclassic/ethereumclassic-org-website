import type { APIRoute } from "astro";
import { itemFor, localeRefPaths, withOwnText } from "../../i18n/static-paths";
import { entityTwinKey } from "../../layouts/cache-key";
import { entityItems } from "../../layouts/entity-data";
import { markdownResponse } from "../../surfaces/respond";
import { entityTwin } from "../../surfaces/twin-data";

export async function getStaticPaths() {
  return localeRefPaths(withOwnText(entityItems), (item) => ({ id: item.node.id }), entityTwinKey);
}

export const GET: APIRoute = async ({ props, site }) => {
  const { locale, ref } = props as { locale: string; ref: string };
  return markdownResponse(await entityTwin(await itemFor(entityItems, locale, ref), String(site)));
};
