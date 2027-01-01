import { type GraphNode, getGraph } from "../../graph/index";
import { titleIn } from "../../graph/index-scan";
import { listed } from "../../graph/select";
import { localizePath } from "../../i18n/paths";
import { entityTypes } from "../../schemas/entity-types";

const live = (n: GraphNode): boolean =>
  (entityTypes as readonly string[]).includes(n.kind) && listed(n);

const entityUrl = (node: GraphNode, locale: string): string => localizePath(`/${node.id}/`, locale);

export interface PortalFaq {
  id: string;
  title: string;
  href: string;
  count: number;
}

export interface PortalData {
  total: number;
  faqs: { href?: string; total: number; hubs: PortalFaq[] };
}

export const faqHubs = [
  "user-faqs",
  "investor-faqs",
  "miner-faqs",
  "developer-faqs",
  "researcher-faqs",
  "contributor-faqs",
] as const;

export async function portalData(locale: string): Promise<PortalData> {
  const graph = await getGraph();
  const pages = [...graph.nodes.values()].filter(live);

  const faqs = faqHubs
    .map((id) => graph.node(id))
    .filter((n): n is GraphNode => n !== undefined && listed(n))
    .map((hub) => ({
      id: hub.id,
      title: titleIn(hub, locale),
      href: entityUrl(hub, locale),
      count: graph.questionsOf(hub.key).length,
    }));
  const faqHub = graph.node("faqs");

  return {
    total: pages.length,
    faqs: {
      ...(faqHub && listed(faqHub) ? { href: entityUrl(faqHub, locale) } : {}),
      total: faqs.reduce((sum, faq) => sum + faq.count, 0),
      hubs: faqs,
    },
  };
}
