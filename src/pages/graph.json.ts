import type { APIRoute } from "astro";
import { getGraph } from "../graph/index";
import { graphJson } from "../surfaces/catalog";
import { jsonResponse } from "../surfaces/respond";

export const GET: APIRoute = async ({ site }) =>
  jsonResponse(graphJson(await getGraph(), String(site).replace(/\/+$/, "")));
