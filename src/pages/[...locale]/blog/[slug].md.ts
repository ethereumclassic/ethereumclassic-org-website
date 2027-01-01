import type { APIRoute } from "astro";
import { itemFor, localeRefPaths, withOwnText } from "../../../i18n/static-paths";
import { postTwinKey } from "../../../layouts/cache-key";
import { postItems } from "../../../layouts/entity-data";
import { markdownResponse } from "../../../surfaces/respond";
import { postTwin } from "../../../surfaces/twin-data";

export async function getStaticPaths() {
  return localeRefPaths(withOwnText(postItems), (item) => ({ slug: item.node.id }), postTwinKey);
}

export const GET: APIRoute = async ({ props, site }) => {
  const { locale, ref } = props as { locale: string; ref: string };
  return markdownResponse(await postTwin(await itemFor(postItems, locale, ref), String(site)));
};
