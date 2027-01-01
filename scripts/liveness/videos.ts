// The liveness check for content/videos, run with the projects by
// `pnpm liveness --audit` or alone by `pnpm liveness --videos`.
//
// A YouTube video is asked twice, with no key. Its oEmbed answer is 200 for
// a public video, 401 or 403 for a private or embedding-disabled one and 404
// for a removed one, and its still at i.ytimg.com is 404 for a video that is
// gone and 200 for one that only refuses embedding. A video that is not up
// is asked again after a pause, so a rate limit is not read as a dead video,
// and its watch page names the reason ("Private video", "This video is
// unavailable", an account "terminated"). Odysee and PeerTube answer 404
// for a removed video. X Spaces have no public check and stay unknown.
//
// The retirement policy is the projects' one (history.ts). A video whose
// provider answers on both checks that it is gone, removed, private or with
// its channel closed, is the provider's own notice and is retired at once,
// as a project with a shutdown notice is. One that only refuses embedding is
// down, and is retired once our runs have seen it so for two months.
// Retiring writes `lifecycle` into the video's file and an archive record
// for its watch page with the Wayback Machine's copy closest to the day it
// was posted, which the video page links. Each run also fills in a video's
// `channelUrl` from oEmbed, or for a gone video from a live video of the
// same channel or the archived watch page.
//
// The run's table goes to .cache/liveness/videos.json. If most videos
// read as gone the answers are not trusted (a consent or bot page from a
// proxy) and nothing is applied.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parse } from "yaml";
import { archiveKey, readArchive } from "../../src/links/archive";
import { watchUrl } from "../../src/links/video";
import type { VideoGoneReason } from "../../src/schemas/records";
import { plain, putRecord } from "../links/lib/records";
import { mapPool } from "./fetch";
import { decide, type History, observe } from "./history";
import { livenessDir } from "./types";

/** A GET, the fetch the job runs with or a recorded one in the tests. */
export type Get = (url: string, init?: { headers?: Record<string, string> }) => Promise<Response>;

export const videosNetwork = "local";

/** One video file, the fields the check reads. */
export interface VideoFile {
  /** The file name without .yaml, the page's id. */
  file: string;
  provider: string;
  id: string;
  instance?: string;
  url?: string;
  title: string;
  date: string;
  channel?: string;
  channelUrl?: string;
  lifecycle?: { status: string; since: string; reason: string };
}

export interface VideoCheck {
  file: string;
  provider: string;
  id: string;
  title: string;
  date: string;
  state: "up" | "down" | "unknown";
  /** Why it is down, when it is. */
  reason?: VideoGoneReason;
  /** The provider's own answer settles it, retire at once. */
  closed: boolean;
  /** What the checks saw, "oembed 403, still 404, watch page: Private video". */
  detail: string;
  /** The channel as oEmbed names it. */
  channel?: { name: string; url: string };
}

export interface VideoAudit {
  run: { startedAt: string; finishedAt: string };
  videos: Record<string, VideoCheck>;
}

export const oembedUrl = (id: string) =>
  `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`;
export const stillUrl = (id: string) =>
  `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
export const watchPageUrl = (id: string) =>
  `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;

/** Headers that get the English watch page past the EU consent wall. */
const watchHeaders = {
  "accept-language": "en-US,en;q=0.9",
  cookie: "CONSENT=YES+1; SOCS=CAI",
  "user-agent":
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36",
};

/** What a watch page says of a video that does not play, from its playabilityStatus. */
export interface Playability {
  status: string;
  reason?: string;
  terminated: boolean;
}

export function playability(html: string): Playability | undefined {
  const m = html.match(/"playabilityStatus":\{"status":"([A-Z_]+)"(?:,"reason":"([^"]*)")?/);
  if (!m?.[1]) return undefined;
  return {
    status: m[1],
    ...(m[2] ? { reason: m[2] } : {}),
    terminated: /account associated with this video has been terminated/i.test(html),
  };
}

/** The verdict of one round of YouTube answers. */
export function classifyYoutube(seen: {
  oembed?: number;
  still?: number;
  watch?: Playability;
}): Pick<VideoCheck, "state" | "reason" | "closed"> {
  const { oembed, still, watch } = seen;
  if (oembed === 200 && still === 200) return { state: "up", closed: false };
  const refused = oembed === 401 || oembed === 403;
  const missing = refused || oembed === 404;
  // Both say it is gone, the watch page names why when it answered.
  if (missing && still === 404) {
    if (watch?.status === "OK") return { state: "unknown", closed: false };
    const reason: VideoGoneReason = watch?.terminated
      ? "account-closed"
      : watch?.status === "LOGIN_REQUIRED" || /private/i.test(watch?.reason ?? "")
        ? "private"
        : watch?.status === "ERROR" || watch?.status === "UNPLAYABLE"
          ? "removed"
          : oembed === 404
            ? "removed"
            : "private";
    return { state: "down", reason, closed: true };
  }
  // The still is there and oEmbed refuses: it plays only on YouTube.
  if (refused && still === 200 && (!watch || watch.status === "OK"))
    return { state: "down", reason: "embedding-disabled", closed: false };
  return { state: "unknown", closed: false };
}

const statusOf = async (get: Get, url: string, init?: Parameters<Get>[1]) => {
  try {
    const res = await get(url, init);
    return res;
  } catch {
    return undefined;
  }
};

/** One round of checks of a YouTube video, the watch page only when it is not up. */
async function youtubeRound(get: Get, id: string) {
  const [o, s] = await Promise.all([statusOf(get, oembedUrl(id)), statusOf(get, stillUrl(id))]);
  let channel: VideoCheck["channel"];
  if (o?.status === 200) {
    try {
      const body = (await o.json()) as { author_name?: string; author_url?: string };
      if (body.author_name && body.author_url)
        channel = { name: body.author_name, url: body.author_url.replace(/^http:/, "https:") };
    } catch {
      // A body that is not JSON is a consent or bot page, the round reads unknown.
      return { seen: {}, channel, detail: "oembed answered a page that is not JSON" };
    }
  } else await o?.body?.cancel().catch(() => undefined);
  await s?.body?.cancel().catch(() => undefined);
  const seen: Parameters<typeof classifyYoutube>[0] = {
    ...(o ? { oembed: o.status } : {}),
    ...(s ? { still: s.status } : {}),
  };
  if (!(seen.oembed === 200 && seen.still === 200)) {
    const w = await statusOf(get, watchPageUrl(id), { headers: watchHeaders });
    const found = w?.ok ? playability(await w.text()) : undefined;
    if (found) seen.watch = found;
  }
  const detail = [
    `oembed ${seen.oembed ?? "no answer"}`,
    `still ${seen.still ?? "no answer"}`,
    ...(seen.watch
      ? [
          `watch page ${seen.watch.status}${seen.watch.reason ? `, ${seen.watch.reason}` : ""}${seen.watch.terminated ? ", account terminated" : ""}`,
        ]
      : []),
  ].join(", ");
  return { seen, channel, detail };
}

/** A provider with a plain page or API that answers 404 for a removed video. */
async function pageRound(get: Get, url: string | undefined) {
  if (!url) return { state: "unknown" as const, detail: "no address to check" };
  const res = await statusOf(get, url);
  await res?.body?.cancel().catch(() => undefined);
  const detail = `${url} ${res?.status ?? "no answer"}`;
  if (res?.status === 200) return { state: "up" as const, detail };
  if (res?.status === 404 || res?.status === 410)
    return { state: "down" as const, reason: "removed" as const, detail };
  return { state: "unknown" as const, detail };
}

/**
 * Checks one video. A first round that is not up is asked again after
 * `pauseMs`. Up on the second round is up, otherwise the second round
 * stands only when it agrees with the first, else the video is unknown and
 * nothing changes.
 */
export async function checkVideo(
  video: VideoFile,
  options: { get: Get; pauseMs?: number; sleep?: (ms: number) => Promise<void> },
): Promise<VideoCheck> {
  const { get } = options;
  const sleep = options.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  const base = {
    file: video.file,
    provider: video.provider,
    id: video.id,
    title: video.title,
    date: video.date,
  };
  const round = async () => {
    if (video.provider === "youtube") {
      const r = await youtubeRound(get, video.id);
      return { ...classifyYoutube(r.seen), detail: r.detail, channel: r.channel };
    }
    if (video.provider === "odysee" || video.provider === "peertube") {
      const api =
        video.provider === "peertube" && video.instance
          ? `${video.instance.replace(/\/+$/, "")}/api/v1/videos/${encodeURIComponent(video.id)}`
          : watchUrl(video);
      const r = await pageRound(get, api);
      return { ...r, closed: r.state === "down", channel: undefined };
    }
    return {
      state: "unknown" as const,
      closed: false,
      detail: `${video.provider} has no public check`,
      channel: undefined,
    };
  };
  const first = await round();
  if (first.state === "up" || video.provider === "x-space") return finish(base, first);
  await sleep(options.pauseMs ?? 5_000);
  const second = await round();
  // Up on the retry is up, the first answer was a limit or a hiccup.
  if (second.state === "up") return finish(base, second);
  if (second.state !== first.state || second.reason !== first.reason)
    return finish(base, {
      state: "unknown",
      closed: false,
      detail: `the two checks disagree, first ${first.detail}, then ${second.detail}`,
      channel: second.channel ?? first.channel,
    });
  return finish(base, { ...second, detail: `${second.detail}, the same on a second check` });
}

function finish(
  base: Pick<VideoCheck, "file" | "provider" | "id" | "title" | "date">,
  r: {
    state: VideoCheck["state"];
    reason?: VideoGoneReason | undefined;
    closed: boolean;
    detail: string;
    channel?: VideoCheck["channel"] | undefined;
  },
): VideoCheck {
  return {
    ...base,
    state: r.state,
    ...(r.reason && r.state === "down" ? { reason: r.reason } : {}),
    closed: r.state === "down" && r.closed,
    detail: r.detail,
    ...(r.channel ? { channel: r.channel } : {}),
  };
}

/** Every video file under content/videos. */
export async function readVideos(root: string): Promise<VideoFile[]> {
  const { readdir } = await import("node:fs/promises");
  const dir = join(root, "content/videos");
  const names = (await readdir(dir)).filter((n) => n.endsWith(".yaml")).sort();
  return Promise.all(
    names.map(async (name) => {
      const data = parse(await readFile(join(dir, name), "utf8")) as Record<string, unknown>;
      const date =
        data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);
      return { ...(data as Omit<VideoFile, "file" | "date">), file: name.slice(0, -5), date };
    }),
  );
}

/** Checks every video, `concurrency` at a time. */
export async function auditVideos(
  videos: readonly VideoFile[],
  options: {
    get: Get;
    concurrency?: number;
    pauseMs?: number;
    log?: (line: string) => void;
    now?: () => Date;
  },
): Promise<VideoAudit> {
  const now = options.now ?? (() => new Date());
  const startedAt = now().toISOString();
  const checks = await mapPool(videos, options.concurrency ?? 6, async (video) => {
    const check = await checkVideo(video, options);
    if (check.state !== "up")
      options.log?.(`${check.state.padEnd(8)} ${check.file}, ${check.detail}`);
    return check;
  });
  return {
    run: { startedAt, finishedAt: now().toISOString() },
    videos: Object.fromEntries(checks.map((c) => [c.file, c])),
  };
}

/**
 * True when the answers look like a proxy's consent or bot page rather than
 * YouTube's: most videos gone or unknown, or none checked as up.
 */
export function untrusted(audit: VideoAudit): string | undefined {
  const all = Object.values(audit.videos);
  if (all.length === 0) return undefined;
  const up = all.filter((c) => c.state === "up").length;
  if (up === 0) return "no video checked as up";
  if (up < all.length / 2) return `only ${up} of ${all.length} videos checked as up`;
  return undefined;
}

export const videosFile = (root: string) => join(root, livenessDir, "videos.json");

export async function writeVideoAudit(root: string, audit: VideoAudit): Promise<string> {
  const file = videosFile(root);
  await mkdir(join(root, livenessDir), { recursive: true });
  await writeFile(file, `${JSON.stringify(audit, null, 2)}\n`);
  return file;
}

export async function readVideoAudit(root: string): Promise<VideoAudit> {
  return JSON.parse(await readFile(videosFile(root), "utf8")) as VideoAudit;
}

/** The history key of a video, apart from every project id. */
export const historyKey = (file: string) => `video/${file}`;

/** Adds the run's checks to the shared history (history.ts). */
export function recordVideoHistory(
  history: History,
  audit: VideoAudit,
  videos: readonly VideoFile[],
) {
  const on = audit.run.startedAt.slice(0, 10);
  for (const video of videos) {
    const check = audit.videos[video.file];
    const url = watchUrl(video);
    if (!check || !url) continue;
    observe(
      history,
      historyKey(video.file),
      url,
      [{ on, network: videosNetwork, state: check.state, detail: check.detail }],
      { ...(check.reason ? { reason: check.reason } : {}), closed: check.closed },
    );
  }
}

/**
 * The fields to write into a video's YAML, in place: `channelUrl` after
 * `channel`, `lifecycle` at the end. Text edits, so the file keeps its
 * layout. A field already there is replaced.
 */
export function videoFileText(
  raw: string,
  set: { channelUrl?: string; lifecycle?: { since: string; reason: string } },
): string {
  const lines = raw.replace(/\n+$/, "").split("\n");
  const topKey = (line: string) => line.match(/^([A-Za-z][\w-]*):/)?.[1];
  const drop = (key: string) => {
    const at = lines.findIndex((l) => topKey(l) === key);
    if (at < 0) return -1;
    let end = at + 1;
    while (end < lines.length && /^\s/.test(lines[end] ?? "")) end++;
    lines.splice(at, end - at);
    return at;
  };
  if (set.channelUrl) {
    const was = drop("channelUrl");
    const channel = lines.findIndex((l) => topKey(l) === "channel");
    const at = channel >= 0 ? channel + 1 : was >= 0 ? was : lines.length;
    lines.splice(at, 0, `channelUrl: ${set.channelUrl}`);
  }
  if (set.lifecycle) {
    drop("lifecycle");
    lines.push(
      "lifecycle:",
      "  status: retired",
      `  since: ${set.lifecycle.since}`,
      `  reason: ${set.lifecycle.reason}`,
    );
  }
  return `${lines.join("\n")}\n`;
}

/** One Wayback capture, the snapshot address and its day. */
export interface Copy {
  snapshot: string;
  snapshotAt: string;
}

const copyAt = (timestamp: string, original: string): Copy => ({
  snapshot: `https://web.archive.org/web/${timestamp}/${original}`,
  snapshotAt: `${timestamp.slice(0, 4)}-${timestamp.slice(4, 6)}-${timestamp.slice(6, 8)}`,
});

/** The Wayback Machine's copy of a URL closest to `date`, from its availability API. */
export async function waybackCopy(get: Get, url: string, date: string): Promise<Copy | undefined> {
  const res = await get(
    `https://archive.org/wayback/available?url=${encodeURIComponent(url)}&timestamp=${date.replace(/-/g, "")}`,
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const body = (await res.json()) as {
    archived_snapshots?: {
      closest?: { available?: boolean; url?: string; timestamp?: string; status?: string };
    };
  };
  const c = body.archived_snapshots?.closest;
  if (!c?.available || !c.url || !c.timestamp || (c.status && !c.status.startsWith("2")))
    return undefined;
  const original = c.url.replace(/^https?:\/\/web\.archive\.org\/web\/\d+\//, "");
  return copyAt(c.timestamp, original);
}

/** The successful captures of a URL from the CDX API, closest to `date` first. */
export async function waybackCopies(get: Get, url: string, date: string): Promise<Copy[]> {
  const params = new URLSearchParams({
    url,
    output: "json",
    fl: "timestamp,original",
    filter: "statuscode:200",
    closest: date.replace(/-/g, ""),
    sort: "closest",
    limit: "6",
  });
  const res = await get(`https://web.archive.org/cdx/search/cdx?${params}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const rows = JSON.parse((await res.text()) || "[]") as unknown;
  if (!Array.isArray(rows)) return [];
  return rows
    .slice(1)
    .flatMap((row) =>
      Array.isArray(row) && /^\d{14}$/.test(String(row[0])) && row[1]
        ? [copyAt(String(row[0]), String(row[1]))]
        : [],
    );
}

/**
 * True when an archived watch page shows the video: not the consent wall,
 * and a player that played when it was captured (or, on an old page with no
 * player status, a title).
 */
export function goodCapture(html: string): boolean {
  // A watch page links consent.youtube.com in its scripts, the wall itself is based there.
  const p = playability(html);
  if (p) return p.status === "OK";
  if (/<base href="https:\/\/consent\.youtube\.com\/|<title>Before you continue/.test(html))
    return false;
  return /<meta (?:property="og:title"|name="title") content="[^"]+"/.test(html);
}

/** The raw capture of a Wayback snapshot, without the archive's toolbar. */
const rawCapture = (snapshot: string) => snapshot.replace(/\/web\/(\d+)\//, "/web/$1id_/");

/**
 * The first copy of a watch page that shows the video, the availability
 * API's closest one and then the CDX list, with the page it holds.
 */
export async function goodCopy(
  get: Get,
  url: string,
  date: string,
  log: (line: string) => void = () => undefined,
): Promise<{ copy: Copy; html: string } | undefined> {
  const tried = new Set<string>();
  const attempt = async (copy: Copy | undefined) => {
    if (!copy || tried.has(copy.snapshot)) return undefined;
    tried.add(copy.snapshot);
    try {
      const res = await get(rawCapture(copy.snapshot));
      const html = res.ok ? await res.text() : "";
      if (goodCapture(html)) return { copy, html };
      log(`wayback: ${copy.snapshot} does not show the video`);
    } catch (error) {
      log(`wayback: ${copy.snapshot} failed, ${(error as Error).message}`);
    }
    return undefined;
  };
  try {
    const found = await attempt(await waybackCopy(get, url, date));
    if (found) return found;
  } catch (error) {
    log(`wayback: availability for ${url} failed, ${(error as Error).message}`);
  }
  try {
    for (const copy of await waybackCopies(get, url, date)) {
      const found = await attempt(copy);
      if (found) return found;
    }
  } catch (error) {
    log(`wayback: CDX for ${url} failed, ${(error as Error).message}`);
  }
  return undefined;
}

/** The channel page an archived watch page names, from its raw capture. */
export function channelFromWatchPage(html: string): string | undefined {
  const m =
    html.match(/"ownerProfileUrl":"(https?:\/\/www\.youtube\.com\/[^"]+)"/) ??
    html.match(
      /itemprop="author"[^>]*>\s*<link itemprop="url" href="(https?:\/\/www\.youtube\.com\/[^"]+)"/,
    );
  return m?.[1]?.replace(/^http:/, "https:");
}

/**
 * A channel address as its @handle, the form oEmbed gives, when the
 * channel still answers. /channel/UC… and /user/… pages name their handle
 * as canonicalBaseUrl. A closed channel keeps the address it had.
 */
export async function canonicalChannel(get: Get, url: string): Promise<string> {
  if (!/youtube\.com\/(?:channel|user|c)\//.test(url)) return url;
  try {
    const res = await get(url, { headers: watchHeaders });
    if (!res.ok) return url;
    const handle = (await res.text()).match(/"canonicalBaseUrl":"\/(@[^"/]+)"/)?.[1];
    return handle ? `https://www.youtube.com/${handle}` : url;
  } catch {
    return url;
  }
}

/**
 * A channel's page by the name our files give it, from the videos that are
 * up, already carry one or had it read from an archived page. A name whose
 * videos sit on more than one channel (an event's talks posted by several
 * uploaders) maps to none.
 */
export function channelsByName(
  audit: VideoAudit,
  videos: readonly VideoFile[],
  found: ReadonlyMap<string, string> = new Map(),
): Map<string, string> {
  const seen = new Map<string, Set<string>>();
  for (const v of videos) {
    const url = audit.videos[v.file]?.channel?.url ?? found.get(v.file) ?? v.channelUrl;
    if (!v.channel || !url) continue;
    seen.set(v.channel, (seen.get(v.channel) ?? new Set()).add(url));
  }
  return new Map(
    [...seen].flatMap(([name, urls]) => (urls.size === 1 ? [[name, [...urls][0] as string]] : [])),
  );
}

export interface ApplyResult {
  retired: string[];
  held: { file: string; why: string }[];
  channels: number;
  archived: number;
}

/**
 * Applies the policy to a run's checks. First each video the policy
 * retires gets its `lifecycle` and an archive record for its watch page,
 * with the first archived copy that shows the video, whose page also names
 * the channel. Then every video gets the `channelUrl` the run found, or the
 * one its channel's other videos share.
 */
export async function applyVideos(
  root: string,
  audit: VideoAudit,
  videos: readonly VideoFile[],
  history: History,
  options: { get: Get; skip?: ReadonlySet<string>; log?: (line: string) => void },
): Promise<ApplyResult> {
  const log = options.log ?? (() => undefined);
  const today = audit.run.startedAt.slice(0, 10);
  const contentRoot = join(root, "content");
  const records = await readArchive(contentRoot);
  const result: ApplyResult = { retired: [], held: [], channels: 0, archived: 0 };
  const retiring = new Map<string, { since: string; reason: string }>();
  const fromCapture = new Map<string, string>();
  for (const video of videos) {
    const check = audit.videos[video.file];
    if (check?.state !== "down" || video.lifecycle || options.skip?.has(video.file)) continue;
    const url = watchUrl(video);
    if (!url || !check.reason) continue;
    const entry = history.projects[historyKey(video.file)]?.[url];
    const decision = await decide({ closed: check.closed, entry, today });
    if (decision.action === "hold") {
      result.held.push({ file: video.file, why: decision.why });
      log(`held    video ${video.file}, ${decision.why}`);
      continue;
    }
    retiring.set(video.file, { since: decision.since, reason: check.reason });
    result.retired.push(video.file);
    log(`retired video ${video.file} (${check.reason} since ${decision.since})`);
    const key = archiveKey(url);
    const current = records.get(key);
    const good = await goodCopy(options.get, url, video.date, log);
    if (good) {
      const channel = channelFromWatchPage(good.html);
      if (channel) fromCapture.set(video.file, await canonicalChannel(options.get, channel));
    }
    if (current?.origin !== "manual") {
      const {
        snapshot: _s,
        snapshotAt: _a,
        ...kept
      } = current ? plain(current) : { url: key, origin: "auto" as const };
      const next = {
        ...kept,
        ...(!current || current.status === "unknown"
          ? { status: "dead" as const, since: today }
          : {}),
        ...(good ? good.copy : {}),
      };
      if (await putRecord(contentRoot, records, next as never)) result.archived++;
    }
    log(`archive: ${video.file} ${good?.copy.snapshot ?? "no copy that shows the video"}`);
  }
  const byName = channelsByName(audit, videos, fromCapture);
  for (const video of videos) {
    const check = audit.videos[video.file];
    const lifecycle = retiring.get(video.file);
    const channelUrl =
      check?.channel?.url ??
      fromCapture.get(video.file) ??
      (video.channel ? byName.get(video.channel) : undefined);
    const set: Parameters<typeof videoFileText>[1] = {
      ...(lifecycle ? { lifecycle } : {}),
      ...(channelUrl && channelUrl !== video.channelUrl ? { channelUrl } : {}),
    };
    if (set.channelUrl) result.channels++;
    if (!set.channelUrl && !set.lifecycle) continue;
    const file = join(contentRoot, "videos", `${video.file}.yaml`);
    await writeFile(file, videoFileText(await readFile(file, "utf8"), set));
  }
  return result;
}
