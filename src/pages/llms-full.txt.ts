import type { APIRoute } from "astro";
import { getGraph } from "../graph/index";
import { resolveNodes } from "../graph/query";
import { defaultLocale } from "../i18n/locales";
import { llmsGroups } from "../surfaces/catalog";
import { textResponse } from "../surfaces/respond";
import { entityTwin } from "../surfaces/twin-data";

export const GET: APIRoute = async ({ site }) => {
  const graph = await getGraph();
  const nodes = llmsGroups(graph, defaultLocale).flatMap((g) => g.nodes);
  const twins: string[] = [];
  for (const item of await resolveNodes(graph, nodes, defaultLocale)) {
    twins.push(await entityTwin(item, String(site)));
  }
  return textResponse(twins.join("\n\n"));
};
