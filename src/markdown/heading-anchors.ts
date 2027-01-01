// Must give ids before Astro's heading-ids plugin (always last), with the same github-slugger in
// the same order, so old #anchors stay. Translations take the English ids by position.

import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { defineHastPlugin, type HastNode } from "satteri";

type Element = Extract<HastNode, { type: "element" }>;
type ElementContent = Element["children"][number];

interface Slugger {
  slug(value: string): string;
}

const fromConfig = createRequire(import.meta.url);
const fromAstro = createRequire(fromConfig.resolve("@astrojs/markdown-satteri"));
const { default: GithubSlugger } = (await import(
  /* @vite-ignore */ pathToFileURL(fromAstro.resolve("github-slugger")).href
)) as { default: new () => Slugger };

export function holdsLink(nodes: readonly ElementContent[]): boolean {
  return nodes.some((n) => n.type === "element" && (n.tagName === "a" || holdsLink(n.children)));
}

export function anchored(node: Element, id: string): Element {
  const own = { ...node.properties, id };
  if (holdsLink(node.children)) return { ...node, properties: own };
  return {
    ...node,
    properties: own,
    children: [
      {
        type: "element",
        tagName: "a",
        properties: { href: `#${id}`, dataHeadingAnchor: "" },
        children: node.children,
      },
    ],
  };
}

export const englishHeadingIdsKey = "englishHeadingIds";

export function englishHeadingIds(data: unknown): readonly string[] | undefined {
  const astro = (data as { astro?: { frontmatter?: Record<string, unknown> } } | undefined)?.astro;
  const ids = astro?.frontmatter?.[englishHeadingIdsKey];
  return Array.isArray(ids) && ids.every((id) => typeof id === "string") ? ids : undefined;
}

export const headingAnchors = (factory?: { data?: unknown }) => {
  const slugger = new GithubSlugger();
  const english = englishHeadingIds(factory?.data);
  let n = 0;
  return defineHastPlugin({
    name: "neoclassic-heading-anchors",
    element: {
      filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
      visit(node, ctx) {
        const existing = node.properties?.id;
        const given = english?.[n++];
        const id =
          typeof existing === "string" ? existing : (given ?? slugger.slug(ctx.textContent(node)));
        if (!id) return;
        return anchored(node as Element, id);
      },
    },
  });
};
