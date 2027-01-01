import type { CollectionEntry } from "astro:content";
import type { z } from "astro/zod";
import { attachmentProps } from "../attachments/props";
import type { CreditProps, LinkItem } from "../components/wiki/items";
import { getGraph } from "../graph/index";
import type { QueryItem } from "../graph/query";
import { fill } from "../i18n/format";
import { localizePath } from "../i18n/paths";
import { ui } from "../i18n/ui";
import { uiWiki } from "../i18n/ui-wiki";
import { creditProps } from "../layouts/credit-data";
import {
  authorLinks,
  backlinkProps,
  embeddedInProps,
  linksFor,
  listedInProps,
  poolSharesFor,
  relationProps,
  type SeriesProps,
  seeAlsoProps,
  seriesInfoProps,
  sourceProps,
  withoutRanked,
} from "../layouts/entity-data";
import { hubProps } from "../layouts/hub-data";
import { pagePath } from "../links/page-path";
import { providerNames, watchUrl } from "../links/video";
import type { EntityType } from "../schemas/entity-types";
import type { Query } from "../schemas/query";
import type { videoSchema } from "../schemas/records";
import { describePage } from "./description";
import { lastmodOf } from "./lastmod";
import {
  absolute,
  pageMeta,
  plainText,
  renderTwin,
  resolveBody,
  resolveInline,
  type TwinLink,
  type TwinSection,
} from "./twin";

const sourceLinks = (data: Record<string, unknown>): TwinLink[] =>
  sourceProps(data.sources).map((s) => ({
    title: s.title ?? s.url,
    url: s.url,
    ...(s.date ? { date: s.date } : {}),
  }));

const section = (title: string, items: LinkItem[]): TwinSection => ({ title, items });

function seriesSection(series: SeriesProps | undefined, locale: string): TwinSection[] {
  if (!series) return [];
  const t = ui(locale).entity;
  const link = `[${series.title.replace(/([[\]])/g, "\\$1")}](${series.href})`;
  const text =
    series.part === 0 ? fill(t.seriesIntro, { series: link }) : `${link} #${series.part}`;
  return [{ title: t.series, text, items: series.parts }];
}

const creditItems = (credits: CreditProps[]): TwinLink[] =>
  credits.map((c) => {
    const span = c.from && c.to && c.from !== c.to ? `${c.from} to ${c.to}` : (c.to ?? c.from);
    return {
      title: `${c.name} (${[c.role, span].filter(Boolean).join(", ")})`,
      ...(c.url ? { url: c.url } : {}),
    };
  });

export async function entityTwin(item: QueryItem, site: string): Promise<string> {
  const { locale } = item;
  const t = ui(locale);
  const graph = await getGraph();
  const type = item.node.kind as EntityType;
  const data = item.entry.data as Record<string, unknown>;
  const body = (item.entry as { body?: string }).body ?? "";
  const inline = { graph, locale, site };
  const series = await seriesInfoProps(item.node.key, locale);
  const sections: TwinSection[] = [...seriesSection(series, locale)];
  sections.push(section(t.entity.listedIn, await listedInProps(item.node.key, locale)));
  if (type === "hub") {
    const shares = await poolSharesFor(type, data, locale);
    const hub = withoutRanked(
      await hubProps(
        data as {
          featured: string[];
          sections: { title: string; description?: string; query: Query }[];
        },
        body,
        locale,
      ),
      shares,
    );
    if (shares) {
      sections.push({
        title: uiWiki(locale).pools.title,
        items: shares.snapshot.pools.map((p) => {
          const page = p.id ? shares.pages[p.id] : undefined;
          return {
            title: `${page?.title ?? p.name} (${p.share.toFixed(1)}%)`,
            ...(page ? { url: page.href } : {}),
          };
        }),
      });
    }
    sections.push(section(t.entity.featured, hub.featured));
    for (const s of hub.sections) {
      sections.push({
        title: s.title,
        text: s.description ? resolveInline(s.description, site, inline) : undefined,
        items: s.items,
      });
    }
  }
  if (type === "disambiguation") {
    sections.push(
      section(t.entity.targets, await linksFor((data.targets as string[]) ?? [], locale)),
    );
  }
  for (const group of await relationProps(item.node.key, locale)) {
    sections.push(section(group.label, group.items));
  }
  sections.push(section(t.entity.backlinks, await backlinkProps(item.node.key, locale)));
  sections.push(section(t.entity.seeAlso, await seeAlsoProps(item.node.key, locale)));
  sections.push({ title: t.entity.sources, items: sourceLinks(data) });
  sections.push({
    title: t.entity.credits,
    items: creditItems(await creditProps(data.credits, locale)),
  });
  return renderTwin(
    {
      meta: pageMeta(
        {
          id: item.node.id,
          type,
          url: absolute(item.url, site),
          locale,
          title: item.title,
          description: describePage(
            typeof data.summary === "string" ? plainText(data.summary) : undefined,
            body,
          ),
          updated: await lastmodOf(pagePath(type, item.node.id)),
          status: item.node.status === "draft" ? undefined : item.node.status,
          series: series?.id,
          part: series?.part,
        },
        {
          ...data,
          ...(typeof data.answer === "string"
            ? { answer: resolveInline(data.answer, site, inline) }
            : {}),
        },
      ),
      title: item.title,
      body: resolveBody(body, { graph, locale, site }),
      sections,
    },
    site,
  );
}

export async function postTwin(item: QueryItem, site: string): Promise<string> {
  const { locale } = item;
  const t = ui(locale);
  const graph = await getGraph();
  const entry = item.entry as CollectionEntry<"blog">;
  const data = entry.data;
  const authors = await authorLinks(data, locale);
  return renderTwin(
    {
      meta: pageMeta(
        {
          slug: item.node.id,
          type: "post",
          url: absolute(item.url, site),
          locale,
          title: item.title,
          description: describePage(data.summary, entry.body ?? ""),
          updated: await lastmodOf(pagePath("post", item.node.id)),
          authors: authors.length > 0 ? authors.map((a) => a.title) : undefined,
          byline: authors.length > 0 ? undefined : data.byline,
        },
        data,
      ),
      title: item.title,
      body: resolveBody(entry.body ?? "", { graph, locale, site }),
      sections: [
        ...seriesSection(await seriesInfoProps(item.node.key, locale), locale),
        {
          title: t.post.attachments.title,
          items: (
            await attachmentProps(data.attachments, {
              locale,
              title: item.title,
              id: item.node.id,
              file: item.node.file,
            })
          ).map((a) => ({
            title: a.title,
            url: a.href,
            summary: ["PDF", a.language, a.pages, a.size].filter(Boolean).join(", "),
          })),
        },
        section(t.post.about, await linksFor(data.about, locale)),
        section(t.post.mentions, await linksFor(data.mentions, locale)),
        { title: t.entity.credits, items: creditItems(await creditProps(data.credits, locale)) },
      ],
    },
    site,
  );
}

export async function videoTwin(item: QueryItem, site: string): Promise<string> {
  const { locale } = item;
  const t = ui(locale);
  const data = item.entry.data as z.output<typeof videoSchema>;
  const watch = watchUrl(data);
  return renderTwin(
    {
      meta: pageMeta(
        {
          slug: item.node.id,
          type: "video",
          url: absolute(localizePath(pagePath("video", item.node.id), locale), site),
          watch,
          locale,
          title: data.title,
          description: data.summary ? plainText(data.summary) : undefined,
          updated: await lastmodOf(pagePath("video", item.node.id)),
        },
        data,
      ),
      title: data.title,
      body: [
        watch
          ? `[${t.video.watchOn} ${providerNames[data.provider] ?? data.provider}](${watch})`
          : "",
        data.channel
          ? `${t.video.channel}: ${data.channelUrl ? `[${data.channel}](${data.channelUrl})` : data.channel}`
          : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
      sections: [
        section(t.video.about, await linksFor(data.about, locale)),
        section(t.video.posts, await embeddedInProps(item.node.key, locale)),
        section(t.post.mentions, await linksFor(data.mentions, locale)),
      ],
    },
    site,
  );
}
