import type { z } from "astro/zod";
import { isPrerelease } from "../../src/links/release";
import type { feedSourceObject } from "../../src/schemas/records";
import type { Http } from "../batch/http";
import type { FeedItemInput } from "./item";
import { childAttr, childText, entryLink, feedEntries, feedHead, isoDay, plainText } from "./xml";

export type FeedSource = z.output<typeof feedSourceObject> & { id: string };

export interface ModuleContext {
  http: Http;
  titleOf(id: string): string | undefined;
}

export type FeedItems = FeedItemInput[] & { covers?: { from?: string; prefix: string } };

export type FeedModule = (source: FeedSource, ctx: ModuleContext) => Promise<FeedItems>;

async function fetchFeed(ctx: ModuleContext, url: string): Promise<string> {
  const got = await ctx.http.get(url, {
    conditional: true,
    headers: { accept: "application/atom+xml, application/rss+xml, application/xml, text/xml" },
  });
  return got.body;
}

const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
};

export interface GitHubRelease {
  tag_name: string;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
}

export const releasesPerPage = 100;

/**
 * REST API, not releases.atom, which lists bare tags, never marks prereleases and dates an entry
 * by its last edit.
 */
export const githubReleases: FeedModule = async (source, ctx) => {
  const got = await ctx.http.get(
    `https://api.github.com/repos/${source.repo}/releases?per_page=${releasesPerPage}`,
    { conditional: true, headers: { accept: "application/vnd.github+json" } },
  );
  const releases = JSON.parse(got.body) as GitHubRelease[];
  const project =
    (source.about[0] && ctx.titleOf(source.about[0])) ?? source.title.replace(/ releases$/i, "");
  const out: FeedItemInput[] = [];
  for (const release of releases) {
    const date = isoDay(release.published_at ?? undefined);
    if (release.draft || release.prerelease || !date || isPrerelease(release.tag_name)) continue;
    out.push({
      source: source.id,
      target: "news",
      title: `${project} ${release.tag_name} released`,
      url: release.html_url,
      date,
      publisher: "GitHub",
      about: source.about,
    });
  }
  const days = releases.map((r) => isoDay(r.published_at ?? undefined)).filter(Boolean) as string[];
  const from = releases.length < releasesPerPage ? undefined : days.sort()[0];
  const prefix = `github.com/${source.repo?.toLowerCase()}/releases/tag/`;
  return Object.assign(out, { covers: { from, prefix } });
};

export const youtube: FeedModule = async (source, ctx) => {
  const xml = await fetchFeed(ctx, source.url as string);
  const out: FeedItemInput[] = [];
  for (const entry of feedEntries(xml)) {
    const id = childText(entry, "yt:videoId");
    const title = childText(entry, "title");
    const date = isoDay(childText(entry, "published"));
    if (!id || !title || !date) continue;
    out.push({
      source: source.id,
      target: "videos",
      title,
      url: `https://www.youtube.com/watch?v=${id}`,
      date,
      youtube: id,
      channel: childText(childText(entry, "author") ?? "", "name"),
      about: source.about,
    });
  }
  return out;
};

export const genericFeed: FeedModule = async (source, ctx) => {
  const xml = await fetchFeed(ctx, source.url as string);
  const publisher = childText(feedHead(xml), "title") ?? host(source.url as string);
  const out: FeedItemInput[] = [];
  for (const entry of feedEntries(xml)) {
    const title = childText(entry, "title");
    const link = entryLink(entry);
    const date = isoDay(
      childText(entry, "published") ?? childText(entry, "updated") ?? childText(entry, "pubDate"),
    );
    if (!title || !link || !date) continue;
    out.push({
      source: source.id,
      target: source.target,
      title: plainText(title),
      url: link,
      date,
      publisher,
      about: source.about,
    });
  }
  return out;
};

const redditHosts = /(^|\.)(reddit\.com|redd\.it)$/;

export const reddit: FeedModule = async (source, ctx) => {
  const xml = await fetchFeed(ctx, source.url as string);
  const out: FeedItemInput[] = [];
  for (const entry of feedEntries(xml)) {
    const title = childText(entry, "title");
    const date = isoDay(childText(entry, "published") ?? childText(entry, "updated"));
    const html = childText(entry, "content") ?? "";
    const shared = [...html.matchAll(/<a href="([^"]+)">\[link\]<\/a>/g)].map(
      (m) => m[1] as string,
    );
    const link = shared.find((url) => !redditHosts.test(host(url) ?? ""));
    if (!title || !date || !link) continue;
    out.push({
      source: source.id,
      target: "news",
      title: plainText(title),
      url: link,
      date,
      publisher: host(link),
      about: source.about,
    });
  }
  return out;
};

export const googleNews: FeedModule = async (source, ctx) => {
  const xml = await fetchFeed(ctx, source.url as string);
  const out: FeedItemInput[] = [];
  for (const entry of feedEntries(xml)) {
    const raw = childText(entry, "title");
    const link = childText(entry, "link");
    const date = isoDay(childText(entry, "pubDate"));
    const publisher = childText(entry, "source");
    if (!raw || !link || !date) continue;
    const title =
      publisher && raw.endsWith(` - ${publisher}`) ? raw.slice(0, -publisher.length - 3) : raw;
    out.push({
      source: source.id,
      target: "news",
      title,
      url: link,
      date,
      publisher: publisher ?? childAttr(entry, "source", "url"),
      about: source.about,
    });
  }
  return out;
};

export const x: FeedModule = async (source) => {
  throw new Error(`${source.id}: X timelines need Apify and a key, which the batch does not hold`);
};

export const modules: Record<FeedSource["kind"], FeedModule> = {
  "github-releases": githubReleases,
  atom: genericFeed,
  rss: genericFeed,
  youtube,
  reddit,
  "google-news": googleNews,
  x,
};
