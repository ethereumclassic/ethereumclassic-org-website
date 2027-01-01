import type { APIRoute, GetStaticPaths } from "astro";
import { ui } from "../../i18n/ui";
import { renderSiteCard } from "../../og/card";
import { type OgImage, siteCardImage } from "../../og/paths";

export const getStaticPaths = (() =>
  [siteCardImage, siteCardImage.square]
    .filter((card) => card !== undefined)
    .map((card) => ({
      params: { card: card.src.slice("/og/".length, -".png".length) },
      props: { card },
    }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ card: OgImage }> = async ({ props }) =>
  new Response(await renderSiteCard(ui("en").siteName, props.card), {
    headers: { "Content-Type": "image/png" },
  });
