import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import {
  about,
  backlinks,
  byCategory,
  byType,
  type QueryItem,
  related,
  relationGroups,
  resolveHub,
  runQuery,
  seeAlso,
  stubBanner,
  stubs,
  timeline,
} from "../graph/query";

const brief = (items: QueryItem[]) =>
  items.map((item) => ({
    key: item.node.key,
    entryId: item.entry.id,
    locale: (item.entry.data as { locale?: string }).locale,
    fallback: item.fallback,
    title: item.title,
    url: item.url,
    stub: item.stub,
  }));

export const GET: APIRoute = async () => {
  const hubs = await getCollection("hub");
  const hub =
    hubs.find((entry) => entry.id === "ja/clients") ?? hubs.find((entry) => entry.id === "clients");
  const resolved = hub ? await resolveHub(hub as never, { locale: "ja" }) : undefined;
  const concept = (await getCollection("concept")).find((entry) => entry.id === "etchash");
  const out = {
    byTypeFork: brief(await byType("fork", { sort: "block" })),
    byTypeEcipJa: brief(await byType("ecip", { locale: "ja" })),
    byTypeProjectJa: brief(await byType("project", { locale: "ja" })),
    byCategoryClient: brief(await byCategory("client")),
    implementedBy: brief(await related("ecip-1099", "implementedBy")),
    aboutCoreGeth: brief(await about("core-geth")),
    timeline: brief(await timeline({ types: ["fork", "event"], from: "2021-01-01" })),
    backlinksCoreGeth: brief(await backlinks("core-geth")),
    seeAlsoEssay: brief(await seeAlso("why-proof-of-work")),
    posts: brief(await runQuery({ type: "post" })),
    stubs: brief(await stubs()),
    stubBanner: concept ? stubBanner(concept as never) : undefined,
    groupsEcip: (await relationGroups("ecip-1099")).map((g) => ({
      name: g.name,
      label: g.label,
      inverse: g.inverse,
      keys: g.items.map((i) => i.node.key),
    })),
    hub: resolved && {
      featured: brief(resolved.featured),
      sections: resolved.sections.map((s) => ({ title: s.title, items: brief(s.items) })),
    },
  };
  return new Response(JSON.stringify(out, null, 2));
};
