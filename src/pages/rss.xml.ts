import type { APIRoute } from "astro";
import { defaultLocale } from "../i18n/locales";
import { feedResponse } from "../surfaces/feed-rss";

export const GET: APIRoute = ({ site }) => feedResponse(defaultLocale, String(site));
