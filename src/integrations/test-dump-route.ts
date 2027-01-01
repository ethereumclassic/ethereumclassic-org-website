import { type CollectionKey, getCollection } from "astro:content";
import type { APIRoute } from "astro";

const names: CollectionKey[] = [
  "project",
  "person",
  "org",
  "fork",
  "ecip",
  "concept",
  "essay",
  "guide",
  "faq",
  "event",
  "network",
  "hub",
  "disambiguation",
  "blog",
  "videos",
  "news",
  "resources",
  "feedSources",
  "feedHidden",
  "facts",
  "metrics",
  "traffic",
  "archive",
];

export const GET: APIRoute = async () => {
  const out: Record<string, unknown[]> = {};
  for (const name of names) {
    const entries = await getCollection(name);
    out[name] = entries.map((entry) => ({
      id: entry.id,
      data: entry.data,
      filePath: "filePath" in entry ? entry.filePath : undefined,
      html: "rendered" in entry ? entry.rendered?.html : undefined,
      headings: "rendered" in entry ? entry.rendered?.metadata?.headings : undefined,
    }));
  }
  return new Response(JSON.stringify(out, null, 2));
};
