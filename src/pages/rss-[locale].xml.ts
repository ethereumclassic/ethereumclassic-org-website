import type { APIRoute } from "astro";
import { defaultLocale, enabledLocales } from "../i18n/locales";
import { feedResponse } from "../surfaces/feed-rss";

export function getStaticPaths() {
  return enabledLocales
    .filter((l) => l.code !== defaultLocale)
    .map((l) => ({ params: { locale: l.code } }));
}

export const GET: APIRoute = ({ params, site }) =>
  feedResponse(params.locale ?? defaultLocale, String(site));
