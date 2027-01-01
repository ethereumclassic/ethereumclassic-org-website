// Done at render, not over dist/ afterwards, so the page copy Astro keeps for incremental builds
// already carries the work.

import { defineMiddleware } from "astro:middleware";
import { withoutSourceSrc } from "./images/body";
import { withArchiveLinks } from "./links/archive-pages";

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!import.meta.env.PROD || !context.isPrerendered) return response;
  if (!response.headers.get("content-type")?.includes("text/html")) return response;
  const html = await response.text();
  if (html.includes("__ASTRO_IMAGE_") || /<img[^>]* src="\.\.?\//.test(html)) {
    throw new Error(`${context.url.pathname}: has an unresolved content image`);
  }
  return new Response(withoutSourceSrc(await withArchiveLinks(html)), {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
});
