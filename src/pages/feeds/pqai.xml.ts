import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getGraph } from "../../graph/index";
import { listed } from "../../graph/select";
import { fill } from "../../i18n/format";
import { pqaiFeed } from "../../i18n/pqai";
import { pqaiClients, pqaiMilestones } from "../../pqai/clients";
import { feedNodes } from "../../surfaces/feed";

export const GET: APIRoute = async ({ site, url }) => {
  const t = pqaiFeed;
  const graph = await getGraph();
  const nodes = [...graph.nodes.values()].filter(listed);
  const releases = feedNodes(nodes, Number.POSITIVE_INFINITY, "releases").flatMap((node) => {
    const link = node.externalUrl ?? "";
    const client = pqaiClients.find((c) => link.startsWith(`${c.repo}/releases/tag/`));
    if (!client || !node.date) return [];
    const tag = decodeURIComponent(link.slice(link.lastIndexOf("/") + 1));
    const name = client.name;
    return [
      { date: node.date, title: `${name} ${tag}`, text: fill(t.release, { name, tag }), url: link },
    ];
  });
  const items = [...pqaiMilestones, ...releases]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 30);
  return rss({
    title: t.title,
    description: t.description,
    site: new URL("/pqai/", site).href,
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    customData: `<atom:link href="${new URL(url.pathname, site).href}" rel="self" type="application/rss+xml"/><language>en</language>`,
    items: items.map((item) => ({
      title: item.title,
      link: item.url,
      pubDate: new Date(`${item.date}T00:00:00Z`),
      description: item.text,
    })),
  });
};
