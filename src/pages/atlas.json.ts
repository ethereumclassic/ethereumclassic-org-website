import type { APIRoute } from "astro";
import { getGraph } from "../graph/index";
import { hubListings } from "../graph/local";
import { atlasJson } from "../surfaces/atlas";

export const GET: APIRoute = async ({ site }) => {
  const graph = await getGraph();
  const atlas = atlasJson(graph, String(site).replace(/\/+$/, ""), hubListings(graph, "en"));
  return new Response(`${JSON.stringify(atlas)}\n`, {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
