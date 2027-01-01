import { getGraph } from "../../graph/index";
import { listed } from "../../graph/select";
import { localizePath } from "../../i18n/paths";
import { ui } from "../../i18n/ui";
import {
  listedTree,
  sitemapAzRoute,
  sitemapRoute,
  siteTree,
  type TreeNode,
  treeNodes,
} from "../../layouts/site-tree";
import { servedForm } from "../../legacy/routes";
import { entityTypes } from "../../schemas/entity-types";

export type SitemapView = "tree" | "az";

export interface SitemapViews {
  root: TreeNode;
  pages: number;
  entities: number;
  types: number;
  tabs: { label: string; href: string; count: number; current: boolean }[];
}

export async function sitemapViews(locale: string, current: SitemapView): Promise<SitemapViews> {
  const t = ui(locale);
  const root = listedTree(await siteTree(locale));
  if (!root) throw new Error("the site tree has no root");
  const pages = treeNodes(root).filter((node) => node.route).length;
  const graph = await getGraph();
  const entities = [...graph.nodes.values()].filter(
    (n) => (entityTypes as readonly string[]).includes(n.kind) && listed(n),
  );
  const href = (route: string) => localizePath(servedForm(route), locale);
  return {
    root,
    pages,
    entities: entities.length,
    types: new Set(entities.map((n) => n.kind)).size,
    tabs: [
      {
        label: t.sitemap.views.tree,
        href: href(sitemapRoute),
        count: pages,
        current: current === "tree",
      },
      {
        label: t.sitemap.views.az,
        href: href(sitemapAzRoute),
        count: entities.length,
        current: current === "az",
      },
    ],
  };
}
