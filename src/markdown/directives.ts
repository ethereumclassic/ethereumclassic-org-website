// Text directives are not ours: Sätteri reads `12:30` as "12" plus a directive named "30", so the
// source text is put back unchanged.

import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineMdastPlugin } from "satteri";
import { spriteSymbol } from "../components/landing/circuit/circuit-data";
import { EntityList } from "../components/markdown/EntityList";
import { SeeAlso } from "../components/markdown/SeeAlso";
import { Timeline, type TimelineLabels } from "../components/markdown/Timeline";
import { Video, VideoGone } from "../components/markdown/Video";
import { contentRoot, projectPath } from "../content-root";
import { type ContentGraph, type GraphNode, getGraph } from "../graph/index";
import { titleIn } from "../graph/index-scan";
import { timelineFacets } from "../graph/timeline";
import { defaultLocale } from "../i18n/locales";
import { capitalise, ui, valueLabel } from "../i18n/ui";
import { videoStill } from "../images/remote";
import { snapshotOf } from "../links/archive";
import { watchUrl } from "../links/video";
import { videoRef } from "../schemas/fields";
import {
  directiveNodes,
  type LeafDirectiveName,
  leafDirectiveNames,
  seeAlsoIds,
  stringAttributes,
} from "./directive-inputs";

type Attributes = Record<string, string>;

interface DirectiveContext {
  file: string;
  locale: string;
}

export function localeOfFile(fileURL: URL | undefined): string {
  const match = fileURL?.pathname.match(/\/index\.([A-Za-z-]+)\.md$/);
  return match?.[1] ?? defaultLocale;
}

function issues(error: { issues: { path: PropertyKey[]; message: string }[] }): string {
  return error.issues
    .map((i) => (i.path.length ? `${i.path.join(".")}: ${i.message}` : i.message))
    .join(", ");
}

function forkSymbol(node: GraphNode): { viewBox: string; markup: string } | undefined {
  const file = resolve(process.cwd(), dirname(node.file), "symbol.svg");
  if (!existsSync(file)) return undefined;
  const { viewBox, attrs, body } = spriteSymbol(node.id, readFileSync(file, "utf8"));
  const group = Object.entries(attrs)
    .map(([k, v]) => ` ${k}="${v}"`)
    .join("");
  return { viewBox, markup: `<g${group}>${body}</g>` };
}

function item(graph: ContentGraph, node: GraphNode, locale: string) {
  return {
    key: node.key,
    kind: node.kind,
    title: titleIn(node, locale),
    url: graph.url(node, locale),
    date: node.date,
    summary: node.summaries[locale] ?? node.summaries[defaultLocale],
    stub: node.stub,
  };
}

function timelineItems(graph: ContentGraph, nodes: readonly GraphNode[], locale: string) {
  return nodes.map((node) => ({
    ...item(graph, node, locale),
    subkind: node.subkind,
    chain: node.chain,
    block: node.block,
    target: node.target,
    symbol: node.kind === "fork" ? forkSymbol(node) : undefined,
  }));
}

function timelineLabels(nodes: readonly GraphNode[], locale: string): TimelineLabels {
  const t = ui(locale);
  const types = t.types as Record<string, readonly [string, string]>;
  const kinds: Record<string, readonly [string, string]> = {};
  const english = ui(defaultLocale);
  for (const node of nodes) {
    const kind = node.subkind;
    if (!kind || kinds[kind]) continue;
    const one = capitalise(valueLabel(t, "eventKind", kind));
    const many = t.timeline.kinds[kind];
    const borrowed =
      many === english.timeline.kinds[kind] &&
      one !== capitalise(valueLabel(english, "eventKind", kind));
    kinds[kind] = [one, many && !borrowed ? many : one];
  }
  return {
    ...t.timeline,
    blockLabel: t.infobox.block,
    filter: t.chrome.filter,
    all: t.search.tabAll,
    types,
    kinds,
    chains: t.values.chain,
  };
}

const renderers: Record<
  LeafDirectiveName,
  (attributes: Attributes, ctx: DirectiveContext) => Promise<ReactElement>
> = {
  async video(attributes, ctx) {
    const { title, ...rest } = attributes;
    const parsed = videoRef.safeParse({
      ...rest,
      offset: rest.offset === undefined ? undefined : Number(rest.offset),
    });
    if (!parsed.success) throw new Error(`${ctx.file}: ::video ${issues(parsed.error)}`);
    const { provider, id, instance, offset } = parsed.data;
    const graph = await getGraph();
    if (graph.videoGone(provider, id)) {
      const watch = watchUrl(parsed.data);
      const archived = watch ? await snapshotOf(contentRoot(), watch) : undefined;
      const t = ui(ctx.locale).archive;
      return createElement(VideoGone, {
        text: t.videoGone,
        ...(archived ? { archived: { href: archived, label: t.archivedPage } } : {}),
      });
    }
    const record = graph.videoFor(provider, id);
    const still = await videoStill({ provider, id });
    return createElement(Video, {
      provider,
      id,
      ...(still ? { still } : {}),
      title: title ?? (record ? titleIn(record, ctx.locale) : undefined),
      instance,
      offset,
      playLabel: ui(ctx.locale).chrome.play,
      ...(record
        ? {
            page: {
              url: graph.url(record, ctx.locale),
              date: record.date,
              label: ui(ctx.locale).video.page,
            },
          }
        : {}),
    });
  },

  async "fork-timeline"(attributes, ctx) {
    const graph = await getGraph();
    const { nodes, error } = directiveNodes(
      { name: "fork-timeline", attributes },
      graph,
      ctx.locale,
    );
    if (error) throw new Error(`${ctx.file}: ::fork-timeline ${error}`);
    return createElement(Timeline, {
      directive: "fork-timeline",
      items: timelineItems(graph, nodes, ctx.locale),
      labels: timelineLabels(nodes, ctx.locale),
    });
  },

  async timeline(attributes, ctx) {
    const graph = await getGraph();
    const { nodes, error } = directiveNodes({ name: "timeline", attributes }, graph, ctx.locale);
    if (error) throw new Error(`${ctx.file}: ::timeline ${error}`);
    return createElement(Timeline, {
      items: timelineItems(graph, nodes, ctx.locale),
      labels: timelineLabels(nodes, ctx.locale),
      facets: timelineFacets(nodes),
    });
  },

  async list(attributes, ctx) {
    const graph = await getGraph();
    const { nodes, error } = directiveNodes({ name: "list", attributes }, graph, ctx.locale);
    if (error) throw new Error(`${ctx.file}: ::list ${error}`);
    return createElement(EntityList, {
      items: nodes.map((node) => item(graph, node, ctx.locale)),
      query: JSON.stringify(attributes),
    });
  },

  async "see-also"(attributes, ctx) {
    const graph = await getGraph();
    const { ids, error } = seeAlsoIds(attributes);
    if (error) throw new Error(`${ctx.file}: ::see-also ${error}`);
    const items = ids.map((id) => {
      const link = graph.link(id, ctx.locale);
      if (!link) throw new Error(`${ctx.file}: ::see-also "${id}" is not an id`);
      return { title: link.title, url: link.url, stub: link.node.stub };
    });
    return createElement(SeeAlso, { label: ui(ctx.locale).entity.seeAlso, items });
  },
};

const isOurs = (name: string): name is LeafDirectiveName =>
  (leafDirectiveNames as readonly string[]).includes(name);

function fileOf(fileURL: URL | undefined): string {
  return fileURL ? projectPath(fileURLToPath(fileURL)) : "<markdown>";
}

function where(fileURL: URL | undefined, node: { position?: { start: { line: number } } }) {
  const line = node.position?.start.line;
  return line ? `${fileOf(fileURL)}:${line}` : fileOf(fileURL);
}

export const directives = defineMdastPlugin({
  name: "neoclassic-directives",
  options: { position: true },

  async leafDirective(node, ctx) {
    if (!isOurs(node.name)) {
      throw new Error(`${where(ctx.fileURL, node)}: unknown directive ::${node.name}`);
    }
    const attributes: Attributes = stringAttributes(node.attributes);
    const element = await renderers[node.name](attributes, {
      file: where(ctx.fileURL, node),
      locale: localeOfFile(ctx.fileURL),
    });
    return { type: "html", value: renderToStaticMarkup(element) };
  },

  containerDirective(node, ctx) {
    throw new Error(`${where(ctx.fileURL, node)}: unknown directive :::${node.name}`);
  },

  textDirective(node, ctx) {
    const position = node.position;
    if (!position || position.start.offset === undefined || position.end.offset === undefined) {
      return { type: "text", value: `:${node.name}` };
    }
    return { type: "text", value: ctx.source.slice(position.start.offset, position.end.offset) };
  },
});
