import type { APIRoute } from "astro";
import { type NeoMode, neoLogoSvg, neoModes } from "../../brand/neo-logo";

export function getStaticPaths() {
  return neoModes.map((mode) => ({ params: { file: `neo-logo-${mode}` }, props: { mode } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(neoLogoSvg((props as { mode: NeoMode }).mode), {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
  });
