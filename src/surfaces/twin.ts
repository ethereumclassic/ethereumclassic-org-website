import { stringify } from "yaml";
import type { ContentGraph, GraphNode } from "../graph/index";
import { titleIn } from "../graph/index-scan";
import { formatQuarter } from "../i18n/format";
import { entityUrl } from "../links/page-path";
import { watchUrl } from "../links/video";
import { escapeMarkdown, mapWikilinks } from "../loaders/wikilink-syntax";
import { directiveNodes, findDirectives, seeAlsoIds } from "../markdown/directive-inputs";
import { headingSlug } from "../markdown/heading-ids";
import { outlineDepths } from "../markdown/heading-outline";
import { computedKeys } from "../schemas/base";

export interface TwinLink {
  title: string;
  url?: string;
  summary?: string;
  date?: string;
}

export interface TwinSection {
  title: string;
  text?: string;
  items: TwinLink[];
}

export interface TwinInput {
  meta: Record<string, unknown>;
  title: string;
  body: string;
  sections: TwinSection[];
}

export function absolute(url: string, site: string): string {
  return new URL(url, site).href;
}

export function twinItem(item: TwinLink, site: string): string {
  const date = item.date ? ` (${item.date})` : "";
  const summary = item.summary
    ? `. ${resolveInline(item.summary.replace(/\s+/g, " ").trim(), site)}`
    : "";
  const title = escapeMarkdown(item.title);
  const shown = item.url ? `[${title}](${absolute(item.url, site)})` : title;
  return `- ${shown}${date}${summary}`;
}

export function twinMeta(data: Record<string, unknown>): Record<string, unknown> {
  const skip = new Set([
    ...computedKeys,
    "image",
    "imageAlt",
    "ogImage",
    "icon",
    "redirectFrom",
    "sources",
    "attachments",
  ]);
  const clean = (value: unknown): unknown => {
    if (value instanceof Date) return value.toISOString().slice(0, 10);
    if (Array.isArray(value)) {
      const items = value.map(clean).filter((v) => v !== undefined);
      return items.length > 0 ? items : undefined;
    }
    if (value && typeof value === "object") {
      if ("src" in value && "format" in value) return undefined;
      const entries = Object.entries(value)
        .map(([k, v]) => [k, clean(v)] as const)
        .filter(([, v]) => v !== undefined);
      return entries.length > 0 ? Object.fromEntries(entries) : undefined;
    }
    if (value === "" || value === null || value === undefined) return undefined;
    return value;
  };
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    if (skip.has(key)) continue;
    const cleaned = clean(value);
    if (cleaned !== undefined) out[key] = cleaned;
  }
  return out;
}

export interface ResolveOptions {
  graph: ContentGraph;
  locale: string;
  site: string;
}

function directiveMarkdown(
  directive: { name: string; attributes: Record<string, string> },
  options: ResolveOptions,
): string[] {
  const { graph, locale, site } = options;
  const link = (node: GraphNode, extra = "") =>
    `- [${escapeMarkdown(titleIn(node, locale))}](${absolute(graph.url(node, locale), site)})${extra}`;
  if (directive.name === "video") {
    const { provider, id, title } = directive.attributes;
    const record = provider && id ? graph.videoFor(provider, id) : undefined;
    if (record) {
      const date = record.date ? ` (${record.date})` : "";
      return [
        `Video: [${escapeMarkdown(title ?? titleIn(record, locale))}](${absolute(graph.url(record, locale), site)})${date}`,
      ];
    }
    return provider === "youtube" && id ? [`Video: <${watchUrl({ provider, id })}>`] : [];
  }
  if (directive.name === "see-also") {
    return seeAlsoIds(directive.attributes).ids.flatMap((id) => {
      const target = graph.link(id, locale);
      return target ? [`- [${escapeMarkdown(target.title)}](${absolute(target.url, site)})`] : [];
    });
  }
  const { nodes } = directiveNodes(directive, graph, locale);
  if (directive.name === "fork-timeline" || directive.name === "timeline") {
    return nodes.map((n) =>
      link(
        n,
        ` (${n.date ?? (n.target ? `planned ${formatQuarter(n.target)}` : "planned")}${n.block !== undefined ? `, block ${n.block}` : ""})`,
      ),
    );
  }
  return nodes.map((n) => link(n));
}

function wikilinkMarkdown(
  { id, heading, text }: { id: string; heading?: string; text?: string },
  { graph, locale, site }: ResolveOptions,
): string {
  const target = graph.link(id, locale);
  const shown = text || target?.title || id;
  const url = target?.url ?? entityUrl(id, locale);
  const address = heading ? `${url.replace(/#.*$/, "")}#${headingSlug(heading)}` : url;
  return `[${escapeMarkdown(shown)}](${absolute(address, site)})`;
}

const fencePattern = /^ {0,3}(`{3,}|~{3,})/;
const headingPattern = /^(#{1,6})(\s)/;
const localImage = /!\[([^\]]*)\]\((?!https?:|\/)[^)\s]+(?:\s+"[^"]*")?\)/g;
const siteLink = /\]\((\/[^)\s]*)/g;
const siteHref = /(href|src)="(\/[^"]*)"/g;

export function resolveBody(markdown: string, options: ResolveOptions): string {
  const { site } = options;
  const lines = markdown.split("\n");
  for (const directive of findDirectives(markdown)) {
    if (directive.marker !== "::" || directive.line < 1) continue;
    const at = directive.line - 1;
    const line = lines[at] ?? "";
    const start = line.indexOf(`::${directive.name}`);
    if (start < 0) continue;
    const prefix = line.slice(0, start);
    const out = directiveMarkdown(directive, options);
    lines[at] = out.length > 0 ? out.map((l) => `${prefix}${l}`).join("\n") : prefix.trimEnd();
  }
  const withLinks = mapWikilinks(lines.join("\n"), (link) => wikilinkMarkdown(link, options));

  const out = withLinks.split("\n");
  const headings: number[] = [];
  const depths: number[] = [];
  let fence: string | undefined;
  out.forEach((line, i) => {
    const open = line.match(fencePattern)?.[1];
    if (fence) {
      if (open && open[0] === fence[0] && open.length >= fence.length) fence = undefined;
      return;
    }
    if (open) {
      fence = open;
      return;
    }
    const heading = line.match(headingPattern);
    if (heading?.[1]) {
      headings.push(i);
      depths.push(heading[1].length);
    }
    out[i] = line
      .replace(localImage, (_, alt: string) => (alt.trim() ? `*${alt.trim()}*` : ""))
      .replace(siteLink, (_, path: string) => `](${absolute(path, site)}`)
      .replace(siteHref, (_, attr: string, path: string) => `${attr}="${absolute(path, site)}"`);
  });
  const shifted = outlineDepths(depths);
  headings.forEach((i, n) => {
    const line = out[i] ?? "";
    out[i] = line.replace(
      headingPattern,
      (_, __, space: string) => `${"#".repeat(shifted[n] ?? 2)}${space}`,
    );
  });
  return out
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function resolveInline(text: string, site: string, options?: ResolveOptions): string {
  const linked = options
    ? mapWikilinks(text, (link) => wikilinkMarkdown(link, { ...options, site }))
    : text;
  return linked
    .replace(siteLink, (_, path: string) => `](${absolute(path, site)}`)
    .replace(siteHref, (_, attr: string, path: string) => `${attr}="${absolute(path, site)}"`);
}

export function plainText(text: string, options?: Omit<ResolveOptions, "site">): string {
  const linked = mapWikilinks(text, ({ id, text: shown }) => {
    if (shown) return shown;
    return options?.graph.link(id, options.locale)?.title ?? id;
  });
  return linked
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/(\*\*|__|\*|`)/g, "")
    .replace(/\\([\\[\]*_`<])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function renderTwin(input: TwinInput, site: string): string {
  const meta = twinMeta(input.meta);
  const header = Object.keys(meta).length > 0 ? `---\n${stringify(meta).trimEnd()}\n---\n\n` : "";
  const parts = [`# ${input.title}`];
  if (input.body.trim()) parts.push(input.body.trim());
  for (const section of input.sections) {
    if (section.items.length === 0 && !section.text) continue;
    const lines = [`## ${section.title}`];
    if (section.text) lines.push("", resolveInline(section.text.trim(), site));
    if (section.items.length > 0) lines.push("", ...section.items.map((i) => twinItem(i, site)));
    parts.push(lines.join("\n"));
  }
  return `${header}${parts.join("\n\n")}\n`;
}

export function twinPath(pagePath: string): string {
  return `${pagePath.replace(/\/+$/, "")}.md`;
}

export function pageMeta(
  fixed: Record<string, unknown>,
  data: Record<string, unknown>,
): Record<string, unknown> {
  const { url: own, ...rest } = data;
  return { ...fixed, ...rest, ...(own !== undefined ? { sourceUrl: own } : {}), ...fixed };
}
