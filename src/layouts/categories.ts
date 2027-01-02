import type { TreeNode } from "./site-tree";
import { isCategory, type TreeIconName, treeIcon } from "./tree-icons";

export interface Category {
  key: string;
  title: string;
  icon: TreeIconName;
  href?: string;
  pages: number;
  children: Category[];
}

const pagesUnder = (node: TreeNode): number =>
  node.children.reduce((sum, child) => sum + (child.route ? 1 : 0) + pagesUnder(child), 0);

/** What a page says it lists, by address. News and people list more than the pages under them. */
type Listed = ReadonlyMap<string, number>;

function category(node: TreeNode, listed: Listed, parent?: TreeNode, depth = 0): Category[] {
  if (node.kind === "hub" && parent?.kind === "page") return [];
  const icon = treeIcon(node);
  if (!isCategory(node) || !icon) return [];
  const href = node.href ?? node.link;
  return [
    {
      key: node.key,
      title: node.title,
      icon,
      ...(href ? { href } : {}),
      pages: (href && listed.get(href)) || pagesUnder(node),
      children:
        depth < 1 ? node.children.flatMap((child) => category(child, listed, node, depth + 1)) : [],
    },
  ];
}

export function categoryBlocks(root: TreeNode, listed: Listed): Category[] {
  return root.children.flatMap((section) =>
    section.route === "/explore"
      ? section.children.flatMap((child) => category(child, listed))
      : category(section, listed),
  );
}
