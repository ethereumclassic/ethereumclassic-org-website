import { type EntityType, entityTypes } from "../schemas/entity-types";
import type { TreeNode } from "./site-tree";

export const kindIconNames = [
  "project",
  "person",
  "org",
  "fork",
  "ecip",
  "concept",
  "guide",
  "faq",
  "event",
  "network",
  "hub",
  "disambiguation",
  "essay",
  "post",
  "video",
  "news",
  "resource",
] as const;
export type KindIconName = (typeof kindIconNames)[number];

export const treeIconNames = [
  ...kindIconNames,
  "explorer",
  "protocol",
  "book",
  "history",
  "tag",
  "info",
  "home",
  "window",
  "tree",
  "server",
  "flask",
  "people",
  "team",
  "chat",
  "cap",
  "pickaxe",
  "chip",
  "pie",
  "plug",
  "gauge",
  "archive",
  "briefcase",
  "wallet",
  "swap",
  "layers",
  "shop",
  "spanner",
  "terminal",
  "diamond",
  "orbit",
  "trend-line",
  "folder",
  "download",
  "rows",
  "bars",
  "signpost",
  "pen",
  "scales",
  "sunrise",
  "mesh",
  "gem-coin",
  "coins",
  "hammer",
  "grid",
  "door",
  "shield",
  "diverge",
  "north-star",
  "anchor",
  "map",
  "eye",
  "banknote",
  "safe",
  "ingots",
  "bank",
  "report",
  "steps",
  "rocket",
] as const;
export type TreeIconName = (typeof treeIconNames)[number];

/** Every hub's icon, by hub id. A new hub needs a line here. */
export const hubIcons: Record<string, TreeIconName> = {
  apps: "layers",
  channels: "chat",
  clients: "server",
  community: "people",
  courses: "cap",
  "developer-tools": "terminal",
  development: "protocol",
  "development-guides": "guide",
  ecips: "ecip",
  events: "event",
  exchanges: "swap",
  explorers: "explorer",
  faqs: "faq",
  investing: "trend-line",
  knowledge: "book",
  merchants: "shop",
  mining: "pickaxe",
  "mining-pools": "pie",
  "mining-software": "chip",
  network: "network",
  "network-monitors": "gauge",
  networks: "flask",
  repositories: "folder",
  retired: "archive",
  "rpc-endpoints": "plug",
  services: "briefcase",
  teams: "team",
  theory: "orbit",
  timeline: "history",
  tools: "spanner",
  videos: "video",
  wallets: "wallet",
  "why-classic": "diamond",
};

/** Every FAQ page's icon, by id. A new FAQ page needs a line here. */
export const faqIcons: Record<string, TreeIconName> = {
  "contributor-faqs": "pen",
  "developer-faqs": "terminal",
  "investor-faqs": "trend-line",
  "miner-faqs": "pickaxe",
  "researcher-faqs": "flask",
  "user-faqs": "person",
};

export const leafIcons: Record<string, TreeIconName> = {
  "why-code-is-law": "scales",
  "why-genesis": "sunrise",
  "why-decentralism": "mesh",
  "why-eth-btc-etc": "gem-coin",
  "why-sound-money": "coins",
  "why-proof-of-work": "hammer",
  "ethereum-classic-course": "diamond",
  "etc-proof-of-work-course": "hammer",
  "resource/categories-of-decentralization": "grid",
  "resource/ethereum-classic-opportunities": "door",
  "resource/ethereum-classic-vs-ethereum-2-0-what-is-the-difference": "shield",
  "resource/ethereum-classic-etc-wiki": "book",
  "resource/how-to-have-a-vision-for-ethereum-classic-without-creating-a": "north-star",
  "resource/phyros-recap-of-etc-history": "history",
  "resource/the-ethereum-classic-vs-ethereum-1-x-dichotomy": "diverge",
  "resource/why-proof-of-stake-is-less-secure-than-proof-of-work": "anchor",
  "resource/etherplan": "map",
  "resource/ethereum-classic-vision": "eye",
  "resource/etc-is-money": "banknote",
  "resource/decentralized-finance-defi-on-etc-explained": "safe",
  "resource/why-does-ethereum-classic-have-value": "ingots",
  "resource/grayscale-ethereum-classic-trust-etcg": "bank",
  "resource/grayscales-etc-research-report": "report",
  "resource/the-ethereum-classic-monetary-policy-explained": "steps",
  "resource/the-logic-of-why-ethereum-classic-will-rise-1000x-in-the-medium": "rocket",
};

export function tileIcon(key: string, kind: string): TreeIconName | undefined {
  if (leafIcons[key]) return leafIcons[key];
  if (kind === "hub") return hubIcons[key];
  if (kind === "faq") return faqIcons[key] ?? "faq";
  return undefined;
}

export function kindIcon(kind: string): TreeIconName | undefined {
  return (treeIconNames as readonly string[]).includes(kind) ? (kind as TreeIconName) : undefined;
}

export const pageIcons: Record<string, TreeIconName> = {
  "/": "home",
  "/explore": "hub",
  "/news": "news",
  "/news/blog": "post",
  "/news/links": "resource",
  "/news/releases": "download",
  "/news/videos": "video",
  "/people": "person",
  "/sitemap": "tree",
  "/stats": "bars",
};

export const groupIcons: Record<string, TreeIconName> = {
  "retired-testnets": "archive",
  site: "window",
  tags: "tag",
  "videos-tags": "tag",
  "links-tags": "tag",
};

const isType = (name: string): name is EntityType =>
  (entityTypes as readonly string[]).includes(name);

const yearGroup = /-\d{4}$/;

export function treeIcon(node: TreeNode): TreeIconName | undefined {
  if (node.kind === "hub") return hubIcons[node.key.slice(1)];
  if (node.kind === "faq") return faqIcons[node.key.slice(1)];
  if (node.kind === "page") return pageIcons[node.key];
  if (node.kind === "year") return "event";
  if (node.kind === "tag") return "tag";
  if (node.kind === "group") {
    const name = node.key.slice("group:".length);
    if (isType(name)) return name;
    return groupIcons[name] ?? (yearGroup.test(name) ? "event" : undefined);
  }
  return leafIcons[node.key.slice(1)] ?? node.kind;
}

export function isCategory(node: TreeNode): boolean {
  if (node.kind === "hub" || node.kind === "faq") return true;
  if (node.kind === "group") return !yearGroup.test(node.key) && node.children.length > 0;
  return node.kind === "page" && (node.children.length > 0 || pageIcons[node.key] !== undefined);
}
