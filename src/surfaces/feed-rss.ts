import rss from "@astrojs/rss";
import { callCopyKeys } from "../graph/calls";
import type { GraphNode } from "../graph/index";
import { getGraph } from "../graph/index";
import { titleIn } from "../graph/index-scan";
import { inLocale, listed } from "../graph/select";
import { fill } from "../i18n/format";
import { ui } from "../i18n/ui";
import { uiNews } from "../i18n/ui-news";
import {
  creatorElement,
  type FeedView,
  feedChannelData,
  feedCreator,
  feedDescription,
  feedNodes,
} from "./feed";

export async function feedResponse(
  locale: string,
  site: string,
  view: FeedView = "news",
): Promise<Response> {
  const t = ui(locale);
  const tn = uiNews(locale);
  const graph = await getGraph();
  const nodes = feedNodes(
    [...graph.nodes.values()].filter((n) => listed(n) && inLocale(n, locale)),
    undefined,
    view,
    callCopyKeys(graph),
  );
  const kindLabel = (node: GraphNode): string =>
    node.kind === "event"
      ? tn.labels.call
      : node.kind === "video"
        ? t.kinds.video
        : node.kind === "news"
          ? t.kinds.link
          : (t.kinds[node.subkind ?? "post"] ?? "");
  return rss({
    title: view === "news" ? tn.feed.title : fill(tn.feed.viewTitle, { view: tn.views[view] }),
    description: view === "news" ? tn.feed.description : tn.feeds.about[view],
    site,
    xmlns: { atom: "http://www.w3.org/2005/Atom", dc: "http://purl.org/dc/elements/1.1/" },
    customData: feedChannelData(site, locale, nodes, view),
    items: nodes.map((node) => ({
      title: titleIn(node, locale),
      link: graph.url(node, locale),
      pubDate: new Date(`${node.date}T00:00:00Z`),
      description: feedDescription(node, locale),
      categories: [kindLabel(node)].concat(node.tags).filter(Boolean),
      customData: creatorElement(feedCreator(node, graph, locale)),
    })),
  });
}
