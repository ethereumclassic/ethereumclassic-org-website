import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { parse } from "yaml";
import { comparableUrl } from "../../src/graph/index-scan";
import { listDataFiles } from "../../src/loaders/folder";
import { feedSourceSchema } from "../../src/schemas/records";
import { type BatchContext, removePath, repoPath, today, writeIfChanged } from "../batch/context";
import { claimId, datedId } from "../lib/slug";
import { yamlFile } from "../lib/yaml-out";
import { detectLanguage, type FeedItem, feedItem } from "./item";
import { type FeedItems, type FeedSource, type ModuleContext, modules } from "./modules";

const ownHosts = new Set(["ethereumclassic.org"]);

const needsMention = new Set<FeedSource["kind"]>(["google-news"]);
const mentionsEtc = (text: string) => /ethereum\s*classic/i.test(text) || /\bETC\b/.test(text);

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
};

export function youtubeId(url: string): string | undefined {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return undefined;
  }
  const host = u.hostname.toLowerCase().replace(/^(www|m|music)\./, "");
  const id = /^[\w-]{11}$/;
  if (host === "youtu.be") {
    const first = u.pathname.split("/")[1] ?? "";
    return id.test(first) ? first : undefined;
  }
  if (host !== "youtube.com" && host !== "youtube-nocookie.com") return undefined;
  const v = u.searchParams.get("v");
  if (u.pathname === "/watch" && v && id.test(v)) return v;
  const path = u.pathname.match(/^\/(?:shorts|live|embed|v)\/([\w-]{11})(?:\/|$)/);
  return path?.[1];
}

export interface FeedRunOptions {
  only?: string[];
  /** The daily batch reads trusted sources, the weekly pull request the others. */
  trusted: boolean;
  /** The most new items to write, newest first. */
  limit?: number;
}

export async function runFeeds(ctx: BatchContext, options: FeedRunOptions): Promise<string> {
  const scan = await ctx.scan();
  const sources: FeedSource[] = [];
  for (const { file, data } of scan.feedSources) {
    const parsed = feedSourceSchema.safeParse(data);
    if (!parsed.success) throw new Error(`${file}: ${parsed.error.issues[0]?.message}`);
    sources.push({ ...parsed.data, id: basename(file).replace(/\.ya?ml$/, "") });
  }

  const knownUrls = new Set<string>();
  const knownVideos = new Set<string>();
  const ids = { news: new Set<string>(), videos: new Set<string>() };
  for (const { entry, data } of scan.records) {
    if (entry.kind === "news") {
      ids.news.add(entry.id);
      if (entry.url) knownUrls.add(comparableUrl(entry.url));
    } else if (entry.kind === "video") {
      ids.videos.add(entry.id);
      if (data.provider === "youtube" && typeof data.id === "string") knownVideos.add(data.id);
      if (typeof data.url === "string") knownUrls.add(comparableUrl(data.url));
    }
  }
  const recordings = new Set<string>();
  for (const { entry, folder } of scan.entities) {
    const video = folder.index.data.video as { provider?: string; id?: string } | undefined;
    if (entry.type === "event" && video?.provider === "youtube" && video.id) {
      knownVideos.add(video.id);
      recordings.add(video.id);
    }
  }
  for (const { data } of await hiddenFiles(ctx)) {
    if (typeof data.url === "string") knownUrls.add(comparableUrl(data.url));
  }

  const feedWritten = scan.records.filter(
    (r) =>
      (r.entry.kind === "news" || r.entry.kind === "video") && typeof r.data.source === "string",
  );
  const removed = new Set<string>();
  const removeItem = async ({ entry, data }: (typeof feedWritten)[number]) => {
    if (removed.has(entry.key)) return;
    removed.add(entry.key);
    await removePath(join(ctx.content, entry.collection, `${entry.id}.yaml`));
    ids[entry.kind === "news" ? "news" : "videos"].delete(entry.id);
    if (typeof data.url === "string") knownUrls.delete(comparableUrl(data.url));
  };
  for (const record of feedWritten) {
    const video =
      record.entry.kind === "video" ? record.data.id : youtubeId(String(record.data.url ?? ""));
    if (typeof video === "string" && recordings.has(video)) {
      await removeItem(record);
      ctx.log(`feeds: removed ${record.entry.id}, a call recording`);
    }
  }

  const moduleCtx: ModuleContext = {
    http: ctx.http,
    titleOf: (id) => scan.index.entries.get(id)?.titles.en,
  };
  const day = today(ctx.now);
  let fresh: FeedItem[] = [];
  const counts = { sources: 0, seen: 0, old: 0, known: 0, filtered: 0 };
  for (const source of sources.sort((a, b) => a.id.localeCompare(b.id))) {
    if (!source.enabled || source.trusted !== options.trusted) continue;
    if (options.only && !options.only.includes(source.id)) continue;
    counts.sources++;
    let raw: FeedItems;
    try {
      raw = await modules[source.kind](source, moduleCtx);
    } catch (error) {
      ctx.report.failed.push(`${source.id}: ${(error as Error).message}`);
      continue;
    }
    if (raw.covers) {
      const listed = new Map<string, FeedItem>();
      for (const input of raw) {
        const parsed = feedItem.safeParse(input);
        if (parsed.success) listed.set(comparableUrl(parsed.data.url), parsed.data);
      }
      const from = raw.covers.from;
      for (const record of feedWritten) {
        const { data } = record;
        if (data.source !== source.id || typeof data.url !== "string") continue;
        if (!comparableUrl(data.url).toLowerCase().startsWith(raw.covers.prefix)) continue;
        if (removed.has(record.entry.key)) continue;
        if (from && typeof data.date === "string" && data.date < from) continue;
        const now = listed.get(comparableUrl(data.url));
        if (now && now.date === data.date && now.title === data.title) continue;
        await removeItem(record);
        ctx.log(`feeds: removed ${record.entry.id}, ${now ? "rewritten" : "not a release"}`);
      }
    }
    for (const input of raw) {
      counts.seen++;
      const parsed = feedItem.safeParse(input);
      if (!parsed.success) {
        counts.filtered++;
        continue;
      }
      const item = parsed.data;
      if ((source.since && item.date < source.since) || item.date > day) {
        counts.old++;
        continue;
      }
      if (
        ownHosts.has(hostOf(item.url)) ||
        (needsMention.has(source.kind) && !mentionsEtc(item.title))
      ) {
        counts.filtered++;
        continue;
      }
      const key = comparableUrl(item.url);
      const video = item.youtube ?? youtubeId(item.url);
      if (knownUrls.has(key) || (video && knownVideos.has(video))) {
        counts.known++;
        continue;
      }
      knownUrls.add(key);
      if (video) knownVideos.add(video);
      item.language = detectLanguage(item.title);
      fresh.push(item);
    }
  }

  let written = 0;
  fresh.sort((a, b) => a.date.localeCompare(b.date) || a.url.localeCompare(b.url));
  const over = Math.max(0, fresh.length - (options.limit ?? fresh.length));
  fresh = fresh.slice(over);
  for (const item of fresh) {
    const id = claimId(datedId(item.date, item.title), ids[item.target]);
    const path = join(ctx.content, item.target, `${id}.yaml`);
    const file = repoPath(ctx, path);
    const { about, summary } = item;
    const status = "published";
    const text =
      item.target === "videos"
        ? yamlFile(
            "video",
            {
              provider: "youtube",
              id: item.youtube,
              title: item.title,
              date: item.date,
              summary,
              ...(item.youtube ? {} : { url: item.url }),
              channel: item.channel,
              about,
              status,
              source: item.source,
            },
            file,
          )
        : yamlFile(
            "news",
            {
              title: item.title,
              url: item.url,
              date: item.date,
              summary,
              status,
              source: item.source,
              publisher: item.publisher,
              language: item.language,
              about,
            },
            file,
          );
    if (await writeIfChanged(path, text)) written++;
  }
  return `${options.trusted ? "feeds" : "news"}: ${counts.sources} sources, ${counts.seen} items seen, ${counts.known} already known, ${counts.old} outside the date window, ${counts.filtered} filtered, ${written} written${over ? `, ${over} over the limit` : ""}, ${removed.size} removed`;
}

async function hiddenFiles(ctx: BatchContext): Promise<{ data: Record<string, unknown> }[]> {
  const out: { data: Record<string, unknown> }[] = [];
  for (const { path } of await listDataFiles(join(ctx.content, "feeds/hidden"), [
    ".yaml",
    ".yml",
  ])) {
    const data = parse(await readFile(path, "utf8"));
    if (data && typeof data === "object") out.push({ data: data as Record<string, unknown> });
  }
  return out;
}
