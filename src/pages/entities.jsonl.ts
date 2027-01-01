import type { APIRoute } from "astro";
import { getGraph } from "../graph/index";
import { getIndex } from "../graph/index-scan";
import { defaultLocale } from "../i18n/locales";
import { entityItems } from "../layouts/entity-data";
import { entityLines } from "../surfaces/catalog";

export const GET: APIRoute = async ({ site }) => {
  const sameAs = new Map<string, string[]>();
  for (const item of await entityItems(defaultLocale)) {
    const links = (item.entry.data as { sameAs?: string[] }).sameAs ?? [];
    sameAs.set(item.node.id, links);
  }
  const lines = entityLines(
    await getGraph(),
    await getIndex(),
    String(site).replace(/\/+$/, ""),
    (id) => sameAs.get(id) ?? [],
  );
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8" },
  });
};
