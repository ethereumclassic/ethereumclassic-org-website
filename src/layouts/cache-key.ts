// Astro's incremental builds do not track what a page reads from the graph or from files, so each
// key must hash everything the page draws.

import { attachmentProps } from "../attachments/props";
import { poolSharesPlace, rpcStatusPlace } from "../components/data/rpc-providers";
import { entityExtras } from "../components/wiki/entity-extra";
import { keyHash } from "../graph/hash";
import type { QueryItem } from "../graph/query";
import { listed } from "../graph/select";
import { unlocalizePath } from "../i18n/paths";
import { videoCardStill, videoStill } from "../images/remote";
import { fragmentsFor } from "../legacy/fragment-map";
import { entityPath, pagePath } from "../links/page-path";
import { buildSnapshot } from "../live/snapshot";
import type { Attachment } from "../schemas/attachments";
import { lastmodOf } from "../surfaces/lastmod";
import { backlinkRows } from "./backlink-data";
import { contributionRows } from "./contributors-data";
import { creditProps } from "./credit-data";
import {
  embeddedInProps,
  linksFor,
  listedInProps,
  localGraphProps,
  prevNext,
  refsIn,
  relatedPosts,
  relationProps,
  seeAlsoProps,
  seriesInfoProps,
  seriesProps,
} from "./entity-data";
import { type HubData, hubProps } from "./hub-data";
import { newsStream, newsTags, newsViews, nextCall, videoNeighbours } from "./news-data";
import { listedPeople } from "./people-data";
import { siteTree } from "./site-tree";
import { railLinks, routeOfPath, treeNav } from "./tree-nav";

function digestOf(entry: unknown): string {
  const e = entry as { digest?: unknown; data?: unknown; body?: unknown };
  return e.digest !== undefined ? String(e.digest) : keyHash([e.data, e.body ?? null]);
}

function own(item: QueryItem) {
  return {
    digest: digestOf(item.entry),
    title: item.title,
    url: item.url,
    fallback: item.fallback,
    listed: listed(item.node),
    fragments: fragmentsFor(item.url) ?? null,
  };
}

async function navOf(item: QueryItem, locale: string) {
  const tree = await siteTree(locale);
  const route = routeOfPath(item.url ?? "", unlocalizePath);
  return [
    treeNav(tree, route) ?? null,
    railLinks(tree, route, new Map([await listedPeople(locale)])) ?? null,
  ];
}

const ids = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];

async function entityKeyOf(item: QueryItem, locale: string): Promise<string> {
  const key = item.node.key;
  const data = item.entry.data as Record<string, unknown>;
  const body = (item.entry as { body?: string }).body ?? "";
  const hub =
    item.node.kind === "hub" ? await hubProps(data as unknown as HubData, body, locale) : null;
  return keyHash({
    own: own(item),
    nav: await navOf(item, locale),
    relations: await relationProps(key, locale),
    refs: await refsIn(data, locale),
    listedIn: await listedInProps(key, locale),
    series: await seriesProps(key, locale),
    backlinks: await backlinkRows(key, locale),
    seeAlso: await seeAlsoProps(key, locale),
    credits: await creditProps(data.credits, locale, { avatars: true }),
    hub,
    targets: item.node.kind === "disambiguation" ? await linksFor(ids(data.targets), locale) : null,
    contributions:
      item.node.kind === "person" ? await contributionRows(item.node.id, locale) : null,
    graph: (await localGraphProps(key, locale)) ?? null,
    extras: await entityExtras(item.node, locale),
    lastmod: (await lastmodOf(entityPath(item.node.id))) ?? null,
    rpcs: rpcStatusPlace(item.node.kind, data)
      ? ((await buildSnapshot()).rpcs?.checkedAt ?? null)
      : null,
    pools: poolSharesPlace(item.node.kind, data)
      ? ((await buildSnapshot()).pools?.fetchedAt ?? null)
      : null,
  });
}

async function postKeyOf(item: QueryItem, locale: string): Promise<string> {
  const data = item.entry.data as Record<string, unknown>;
  return keyHash({
    own: own(item),
    nav: await navOf(item, locale),
    authors: await linksFor(ids(data.authors), locale),
    about: await linksFor(ids(data.about), locale),
    mentions: await linksFor(ids(data.mentions), locale),
    sequence: await prevNext(item.node.id, locale),
    related: await relatedPosts(item.node.id, locale),
    series: (await seriesInfoProps(item.node.key, locale)) ?? null,
    attachments: await attachmentProps((data.attachments ?? []) as Attachment[], {
      locale,
      title: item.title,
      id: item.node.id,
      file: item.node.file,
    }),
    lastmod: (await lastmodOf(pagePath("post", item.node.id))) ?? null,
  });
}

async function videoKeyOf(item: QueryItem, locale: string): Promise<string> {
  const data = item.entry.data as Record<string, unknown>;
  return keyHash({
    own: own(item),
    nav: await navOf(item, locale),
    near: await videoNeighbours(locale, item.node.key, data.channel as string | undefined),
    about: await linksFor(ids(data.about), locale),
    mentions: await linksFor(ids(data.mentions), locale),
    posts: await embeddedInProps(item.node.key, locale),
    still: (await videoStill(data as { provider?: string; id?: string })) ?? null,
    card: (await videoCardStill(data as { provider?: string; id?: string })) ?? null,
  });
}

const newsDigests = new Map<string, Promise<string>>();

function newsDigest(locale: string): Promise<string> {
  let digest = newsDigests.get(locale);
  if (!digest) {
    digest = (async () =>
      keyHash({
        streams: await Promise.all(newsViews.map((view) => newsStream(locale, view))),
        tags: await newsTags("blog", locale),
        call: (await nextCall(locale)) ?? null,
      }))();
    newsDigests.set(locale, digest);
  }
  return digest;
}

export async function newsPageKey(locale: string, page: Record<string, string>): Promise<string> {
  return keyHash({ news: await newsDigest(locale), page });
}

const pageKeys = new Map<string, Promise<string>>();

function once(
  kind: string,
  key: (item: QueryItem, locale: string) => Promise<string>,
): (item: QueryItem, locale: string) => Promise<string> {
  return (item, locale) => {
    const id = `${kind} ${locale} ${item.node.key}`;
    let found = pageKeys.get(id);
    if (!found) {
      found = key(item, locale);
      pageKeys.set(id, found);
    }
    return found;
  };
}

export const entityPageKey = once("entity", entityKeyOf);
export const postPageKey = once("post", postKeyOf);
export const videoPageKey = once("video", videoKeyOf);

export const entityTwinKey = entityPageKey;
export const postTwinKey = postPageKey;
export async function videoTwinKey(item: QueryItem, locale: string): Promise<string> {
  return keyHash({
    page: await videoPageKey(item, locale),
    lastmod: (await lastmodOf(pagePath("video", item.node.id))) ?? null,
  });
}
