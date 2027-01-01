import type { APIRoute } from "astro";
import { itemFor, localeRefPaths, withOwnText } from "../../../i18n/static-paths";
import { videoTwinKey } from "../../../layouts/cache-key";
import { videoItems } from "../../../layouts/entity-data";
import { markdownResponse } from "../../../surfaces/respond";
import { videoTwin } from "../../../surfaces/twin-data";

export async function getStaticPaths() {
  return localeRefPaths(withOwnText(videoItems), (item) => ({ id: item.node.id }), videoTwinKey);
}

export const GET: APIRoute = async ({ props, site }) => {
  const { locale, ref } = props as { locale: string; ref: string };
  return markdownResponse(await videoTwin(await itemFor(videoItems, locale, ref), String(site)));
};
