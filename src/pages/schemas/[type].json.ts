import type { APIRoute } from "astro";
import { allJsonSchemas } from "../../schemas/json-schema";
import { jsonResponse } from "../../surfaces/respond";

export function getStaticPaths() {
  return Object.entries(allJsonSchemas()).map(([file, schema]) => ({
    params: { type: file.replace(/\.json$/, "") },
    props: { schema },
  }));
}

export const GET: APIRoute = ({ props }) => jsonResponse((props as { schema: unknown }).schema);
