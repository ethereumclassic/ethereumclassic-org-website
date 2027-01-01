import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { isCallNode } from "../graph/calls";
import type { ContentGraph, GraphNode } from "../graph/index";
import { titleIn } from "../graph/index-scan";
import { escapeText } from "../html";
import { defaultLocale } from "../i18n/locales";
import { localizePath } from "../i18n/paths";
import { hostOf } from "../links/host";
import { isRelease } from "../links/release";
import { splitFrontmatter } from "../loaders/frontmatter";
import { describePage } from "./description";

export const feedLimit = 100;

const feedKinds = new Set(["post", "video", "news"]);

const recordedCall = (n: GraphNode): boolean => isCallNode(n) && Boolean(n.recording);

export const feedViews = ["news", "blog", "videos", "links", "releases"] as const;
export type FeedView = (typeof feedViews)[number];

const inFeed: Record<FeedView, (n: GraphNode) => boolean> = {
  news: () => true,
  blog: (n) => n.kind === "post",
  videos: (n) => n.kind === "video" || n.kind === "event",
  links: (n) => n.kind === "news" && !isRelease(n.externalUrl),
  releases: (n) => n.kind === "news" && isRelease(n.externalUrl),
};

export function feedPath(locale: string, view: FeedView = "news"): string {
  if (view !== "news") return `${localizePath("/feeds/", locale)}${view}.xml`;
  return locale === defaultLocale ? "/rss.xml" : `/rss-${locale}.xml`;
}

export function feedNodes(
  nodes: readonly GraphNode[],
  limit = feedLimit,
  view: FeedView = "news",
  skip: ReadonlySet<string> = new Set(),
): GraphNode[] {
  return nodes
    .filter(
      (n) =>
        (feedKinds.has(n.kind) || recordedCall(n)) && n.date && !skip.has(n.key) && inFeed[view](n),
    )
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "") || a.key.localeCompare(b.key))
    .slice(0, limit);
}

const postFiles = new Map<string, { data: Record<string, unknown>; body: string }>();

function readPost(node: GraphNode, cwd: string): { data: Record<string, unknown>; body: string } {
  const file = resolve(cwd, node.file);
  let post = postFiles.get(file);
  if (!post) {
    post = splitFrontmatter(readFileSync(file, "utf8"), node.file);
    postFiles.set(file, post);
  }
  return post;
}

export function feedDescription(node: GraphNode, locale: string, cwd = process.cwd()): string {
  const summary = node.summaries[locale] ?? node.summaries.en;
  const body = !summary && node.kind === "post" ? readPost(node, cwd).body : "";
  return describePage(summary, body) ?? titleIn(node, locale);
}

export function feedCreator(
  node: GraphNode,
  graph: ContentGraph,
  locale: string,
  cwd = process.cwd(),
): string | undefined {
  if (node.kind === "news") return node.source || (node.externalUrl && hostOf(node.externalUrl));
  if (node.kind !== "post") return node.source || undefined;
  const { byline, signed } = readPost(node, cwd).data as {
    byline?: unknown;
    signed?: Record<string, string>;
  };
  const authors = graph
    .related(node.key, "author")
    .map((a) => signed?.[a.id] ?? titleIn(a, locale));
  if (authors.length > 0) return authors.join(", ");
  return typeof byline === "string" && byline ? byline : undefined;
}

export function creatorElement(creator: string | undefined): string {
  return creator ? `<dc:creator>${escapeText(creator)}</dc:creator>` : "";
}

export function feedChannelData(
  site: string,
  locale: string,
  nodes: readonly GraphNode[],
  view: FeedView = "news",
): string {
  const self = new URL(feedPath(locale, view), site).href;
  const newest = nodes[0]?.date;
  return [
    `<atom:link href="${self}" rel="self" type="application/rss+xml"/>`,
    `<language>${locale}</language>`,
    ...(newest
      ? [`<lastBuildDate>${new Date(`${newest}T00:00:00Z`).toUTCString()}</lastBuildDate>`]
      : []),
  ].join("");
}
