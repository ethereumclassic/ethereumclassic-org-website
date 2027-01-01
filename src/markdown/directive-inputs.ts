import { markdownToMdast } from "satteri";
import { type ContentGraph, type GraphNode, graphOf } from "../graph/index";
import type { ContentIndex } from "../graph/index-scan";
import { parseQuery, resultHash, select, timelineNodes } from "../graph/select";
import { defaultLocale } from "../i18n/locales";
import { isEntityType } from "../schemas/entity-types";

export interface FoundDirective {
  name: string;
  marker: "::" | ":::";
  attributes: Record<string, string>;
  line: number;
}

export const leafDirectiveNames = [
  "video",
  "fork-timeline",
  "timeline",
  "list",
  "see-also",
] as const;
export type LeafDirectiveName = (typeof leafDirectiveNames)[number];

export function stringAttributes(attributes: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!attributes || typeof attributes !== "object") return out;
  for (const [key, value] of Object.entries(attributes)) {
    if (typeof value === "string") out[key] = value;
    else if (value !== null && value !== undefined) out[key] = String(value);
  }
  return out;
}

interface MdastLike {
  type: string;
  name?: string;
  attributes?: unknown;
  position?: { start: { line: number } };
  children?: MdastLike[];
}

export function findDirectives(markdown: string): FoundDirective[] {
  if (!markdown.includes("::")) return [];
  const tree = markdownToMdast(markdown, {
    features: { gfm: true, directive: true, headingAttributes: true },
  }) as unknown as MdastLike;
  const found: FoundDirective[] = [];
  const walk = (node: MdastLike) => {
    if ((node.type === "leafDirective" || node.type === "containerDirective") && node.name) {
      found.push({
        marker: node.type === "leafDirective" ? "::" : ":::",
        name: node.name,
        attributes: stringAttributes(node.attributes),
        line: node.position?.start.line ?? 0,
      });
    }
    for (const child of node.children ?? []) walk(child);
  };
  walk(tree);
  return found;
}

const dateAttribute = /^\d{4}-\d{2}-\d{2}$/;

export interface DirectiveResult {
  nodes: GraphNode[];
  error?: string;
}

export function directiveNodes(
  directive: Pick<FoundDirective, "name" | "attributes">,
  graph: ContentGraph,
  locale: string,
): DirectiveResult {
  const { name, attributes } = directive;
  if (name === "list") {
    const { query, error } = parseQuery(attributes);
    if (!query) return { nodes: [], error };
    if (query.id && !graph.node(query.id)) {
      return { nodes: [], error: `id: "${query.id}" is not an entity` };
    }
    return { nodes: select(graph, query, locale) };
  }
  if (name === "fork-timeline") {
    const { chain, from, to, ...rest } = attributes;
    const extra = Object.keys(rest);
    if (extra.length) return { nodes: [], error: `unknown attribute ${extra.join(", ")}` };
    if (chain !== undefined && chain !== "etc" && chain !== "eth") {
      return { nodes: [], error: "chain must be etc or eth" };
    }
    for (const [key, value] of Object.entries({ from, to })) {
      if (value !== undefined && !dateAttribute.test(value)) {
        return { nodes: [], error: `${key} must be a YYYY-MM-DD date` };
      }
    }
    return { nodes: timelineNodes(graph, { types: ["fork"], chain, from, to }) };
  }
  if (name === "timeline") {
    const { types, from, to, ...rest } = attributes;
    const extra = Object.keys(rest);
    if (extra.length) return { nodes: [], error: `unknown attribute ${extra.join(", ")}` };
    const list = (types ?? "").split(/[\s,]+/).filter(Boolean);
    const unknown = list.filter((type) => !isEntityType(type));
    if (!list.length || unknown.length) {
      return {
        nodes: [],
        error: unknown.length
          ? `types: ${unknown.join(", ")} is not an entity type`
          : 'needs types, ::timeline{types="fork event"}',
      };
    }
    for (const [key, value] of Object.entries({ from, to })) {
      if (value !== undefined && !dateAttribute.test(value)) {
        return { nodes: [], error: `${key} must be a YYYY-MM-DD date` };
      }
    }
    return {
      nodes: timelineNodes(graph, { types: list, chain: "etc", forksOfAny: true, from, to }),
    };
  }
  if (name === "see-also") {
    const { ids, error } = seeAlsoIds(attributes);
    if (error) return { nodes: [], error };
    const nodes: GraphNode[] = [];
    for (const id of ids) {
      const link = graph.link(id, locale);
      if (!link) return { nodes: [], error: `"${id}" is not an id` };
      nodes.push(link.node);
    }
    return { nodes };
  }
  return { nodes: [] };
}

export function seeAlsoIds(attributes: Record<string, string>): { ids: string[]; error?: string } {
  const { ids, ...rest } = attributes;
  const extra = Object.keys(rest);
  if (extra.length) return { ids: [], error: `unknown attribute ${extra.join(", ")}` };
  const list = (ids ?? "").split(/[\s,]+/).filter(Boolean);
  if (list.length === 0) return { ids: [], error: 'needs ids, ::see-also{ids="one two"}' };
  return { ids: [...new Set(list)] };
}

export function directiveDigestInputs(
  markdown: string,
  index: ContentIndex,
  locale: string = defaultLocale,
): Record<string, string> {
  const graph = graphOf(index);
  const out: Record<string, string> = {};
  for (const directive of findDirectives(markdown)) {
    if (directive.marker !== "::") continue;
    if (directive.name === "video") {
      const { provider, id } = directive.attributes;
      const record = provider && id ? graph.videoFor(provider, id) : undefined;
      const gone = provider && id ? graph.videoGone(provider, id) : false;
      out[`${directive.line}:video`] = record ? resultHash([record]) : gone ? "gone" : "none";
      continue;
    }
    const { nodes, error } = directiveNodes(directive, graph, locale);
    out[`${directive.line}:${directive.name}`] = error ? `error:${error}` : resultHash(nodes);
  }
  return out;
}
