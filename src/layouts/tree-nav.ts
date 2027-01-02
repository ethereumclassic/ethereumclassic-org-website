import type { TreeKind, TreeNode } from "./site-tree";
import { isCategory, type TreeIconName, treeIcon } from "./tree-icons";

export interface Crumb {
  label: string;
  href?: string;
}

export interface TreeLevel {
  node: TreeNode;
  siblings: TreeNode[];
}

export interface TreePlace {
  levels: TreeLevel[];
  children: TreeNode[];
}

export interface TrailItem {
  key: string;
  label: string;
  href?: string;
  icon?: TreeIconName;
  current?: boolean;
  children?: TrailItem[];
}

export interface TrailCrumb extends TrailItem {
  menu: TrailItem[];
  more?: { label: string; href: string };
}

export interface TreeNav {
  crumbs: TrailCrumb[];
  title: string;
  row: TrailItem[];
  head: Crumb[];
}

export const menuLength = 14;

const menuKinds: ReadonlySet<TreeKind> = new Set(["page", "hub", "faq", "year"]);
const rowKinds: ReadonlySet<TreeKind> = new Set(["page", "hub", "faq"]);
const ownCrumbKinds: ReadonlySet<TreeKind> = new Set([...menuKinds, "group", "tag"]);

const paths = new WeakMap<TreeNode, Map<string, TreeNode[]>>();

function pathsOf(root: TreeNode): Map<string, TreeNode[]> {
  let byRoute = paths.get(root);
  if (!byRoute) {
    const found = new Map<string, TreeNode[]>();
    const walk = (node: TreeNode, above: TreeNode[]) => {
      const path = [...above, node];
      if (node.route) found.set(node.route, path);
      for (const child of node.children) walk(child, path);
    };
    walk(root, []);
    paths.set(root, found);
    byRoute = found;
  }
  return byRoute;
}

export function routeOfPath(pathname: string, unlocalize: (path: string) => string): string {
  const path = unlocalize(pathname);
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

export function treePlace(root: TreeNode, route: string): TreePlace | undefined {
  const path = pathsOf(root).get(route);
  if (!path) return undefined;
  const levels = path.slice(1).map((node, i) => ({
    node,
    siblings: (path[i] as TreeNode).children,
  }));
  return { levels, children: (path.at(-1) as TreeNode).children };
}

const item = (node: TreeNode): TrailItem => {
  const icon = isCategory(node) || node.part ? treeIcon(node) : undefined;
  return {
    key: node.key,
    label: node.title,
    ...((node.href ?? node.link) ? { href: node.href ?? node.link } : {}),
    ...(icon ? { icon } : {}),
  };
};

const isMenuPage = (node: TreeNode) =>
  node.listed && node.href !== undefined && (menuKinds.has(node.kind) || node.part === true);

const hasWayIn = (node: TreeNode) =>
  isMenuPage(node) || (node.kind === "group" && node.listed && node.link !== undefined);

const inMenu = (node: TreeNode) =>
  hasWayIn(node) || (node.kind === "group" && node.listed && node.children.some(hasWayIn));

const menuItem = (node: TreeNode): TrailItem => {
  const under = node.children.filter(hasWayIn).slice(0, menuLength).map(item);
  return { ...item(node), ...(under.length > 0 ? { children: under } : {}) };
};

const inRow = (node: TreeNode) =>
  node.listed && node.href !== undefined && (rowKinds.has(node.kind) || node.part === true);

const isMember = (node: TreeNode) => !ownCrumbKinds.has(node.kind) && !node.part;
const dated: ReadonlySet<TreeKind> = new Set(["post", "video"]);

const plainCrumbs: ReadonlySet<string> = new Set(["/explore"]);

function menuOf({ node, siblings }: TreeLevel): { menu: TrailItem[]; cut: boolean } {
  const none = { menu: [], cut: false };
  if (!ownCrumbKinds.has(node.kind) || plainCrumbs.has(node.route ?? "")) return none;
  const beside = siblings.filter((s) => s !== node && inMenu(s));
  if (beside.length === 0) return none;
  const shown = beside.slice(0, menuLength - 1);
  return {
    menu: [{ ...menuItem(node), current: true }, ...shown.map(menuItem)],
    cut: beside.length > shown.length,
  };
}

export function treeNav(root: TreeNode, route: string): TreeNav | undefined {
  const place = treePlace(root, route);
  const last = place?.levels.at(-1)?.node;
  if (!place || !last) return undefined;
  if (last.kind === "page" && !last.listed) return undefined;

  const shown = ownCrumbKinds.has(last.kind) ? place.levels : place.levels.slice(0, -1);
  const crumbs = shown.map((level, i): TrailCrumb => {
    const { menu, cut } = menuOf(level);
    const parent = i === 0 ? root : (shown[i - 1] as TreeLevel).node;
    return {
      ...item(level.node),
      ...(level.node === last ? { current: true } : {}),
      menu,
      ...(cut && parent.href ? { more: { label: parent.title, href: parent.href } } : {}),
    };
  });
  const own = place.children.filter(inRow);
  const above = place.levels.length >= 3 ? place.levels.at(-2)?.node : undefined;
  const around = above?.children.filter(inRow) ?? [];
  const beside = own.length === 0 && above && inRow(last) && around.length <= menuLength;
  const hub = place.levels.at(-2)?.node;
  const flock =
    hub && isMember(last) && !dated.has(last.kind) && !hub.children.some(inRow)
      ? hub.children.filter((n) => n.listed && (n.href !== undefined ? isMember(n) : n.link))
      : [];
  const among = hub && flock.length >= 2 && flock.length <= menuLength;
  const row = (among ? flock : beside ? around : own)
    .slice(0, menuLength)
    .map((node) => ({ ...item(node), ...(node === last ? { current: true } : {}) }));
  const head = place.levels
    .filter(({ node }) => node.href !== undefined)
    .map(({ node }): Crumb => ({ label: node.title, href: node.href }));
  const title = among ? hub.title : beside ? above.title : last.title;
  return { crumbs, title, row, head };
}

export function trailCrumbs(nav: TreeNav, row = true): TrailCrumb[] {
  const marked = row && nav.row.some((tab) => tab.current);
  return marked && nav.crumbs.at(-1)?.current ? nav.crumbs.slice(0, -1) : nav.crumbs;
}

export interface RailLink extends TrailItem {
  pages?: number;
}

export interface RailLinks {
  title: string;
  href?: string;
  items: RailLink[];
  cut: boolean;
}

const listedUnder = (node: TreeNode): number =>
  node.children.reduce(
    (sum, child) => (child.listed ? sum + (child.route ? 1 : 0) + listedUnder(child) : sum),
    0,
  );

export function railLinks(
  root: TreeNode,
  route: string,
  listed: ReadonlyMap<string, number> = new Map(),
): RailLinks | undefined {
  const place = treePlace(root, route);
  const last = place?.levels.at(-1)?.node;
  if (!place || !last || !inRow(last)) return undefined;
  for (let i = place.levels.length - 1; i >= 0; i--) {
    const { node, siblings } = place.levels[i] as TreeLevel;
    const around = siblings.filter(inRow);
    if (!around.some((s) => s !== node)) continue;
    const parent = i === 0 ? root : (place.levels[i - 1] as TreeLevel).node;
    const href = parent.href ?? parent.link;
    return {
      title: parent.title,
      ...(href ? { href } : {}),
      items: around.slice(0, menuLength).map((n): RailLink => {
        const pages = (n.href && listed.get(n.href)) || listedUnder(n);
        return {
          ...item(n),
          ...(pages > 0 ? { pages } : {}),
          ...(n === last ? { current: true } : {}),
        };
      }),
      cut: around.length > menuLength,
    };
  }
  return undefined;
}
