// Network failures and 5xx are never recorded, so the last good copy stays in use. Unused files
// are dropped after 30 days, which relies on the daily forced full build rendering every page.

import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, utimes, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import sharp, { type Metadata } from "sharp";

export function remoteCacheDir(env = process.env): string {
  return resolve(env.NEOCLASSIC_CACHE_DIR ?? "node_modules/.astro", "remote-images");
}

export const remoteBase = "/_astro/remote/";

const day = 86_400_000;
export const freshFor = { ok: 30 * day, missing: 7 * day } as const;

interface SourceRecord {
  url: string;
  state: "ok" | "missing";
  fetched: string;
}

export interface RemoteImage {
  src: string;
  srcset?: string;
  width: number;
  height: number;
}

export interface RemoteImageOptions {
  width: number;
  height: number;
  widths?: readonly number[];
  quality?: number;
  accept?: (meta: Metadata) => boolean;
}

export function isFresh(record: Pick<SourceRecord, "state" | "fetched">, now: number): boolean {
  const at = Date.parse(record.fetched);
  return Number.isFinite(at) && now - at < freshFor[record.state];
}

const sha = (...parts: (string | Buffer)[]): string => {
  const hash = createHash("sha256");
  for (const part of parts) hash.update(part);
  return hash.digest("hex").slice(0, 16);
};

export function srcsetOf(files: readonly { src: string; width: number }[]): string {
  return files.map((f) => `${f.src} ${f.width}w`).join(", ");
}

const limit = 6;
let active = 0;
const queue: (() => void)[] = [];
async function slot<T>(work: () => Promise<T>): Promise<T> {
  if (active >= limit) await new Promise<void>((go) => queue.push(go));
  active++;
  try {
    return await work();
  } finally {
    active--;
    queue.shift()?.();
  }
}

async function download(url: string): Promise<Response | undefined> {
  try {
    return await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(15_000),
      headers: { "user-agent": "ethereumclassic.org build (+https://ethereumclassic.org)" },
    });
  } catch {
    return undefined;
  }
}

async function fetchSource(url: string): Promise<Buffer | undefined> {
  const dir = join(remoteCacheDir(), "sources");
  const key = sha(url);
  const recordFile = join(dir, `${key}.json`);
  const bytesFile = join(dir, `${key}.bin`);
  const record = (await readFile(recordFile, "utf8")
    .then((text) => JSON.parse(text) as SourceRecord)
    .catch(() => undefined)) as SourceRecord | undefined;
  const kept =
    record?.state === "ok" ? await readFile(bytesFile).catch(() => undefined) : undefined;
  if (record && isFresh(record, Date.now()) && (record.state === "missing" || kept)) return kept;

  if (process.env.NEOCLASSIC_REMOTE_IMAGES === "off") return kept;
  const res = await slot(() => download(url));
  const save = (state: SourceRecord["state"]) =>
    writeFile(recordFile, JSON.stringify({ url, state, fetched: new Date().toISOString() }));
  await mkdir(dir, { recursive: true });
  if (res?.ok) {
    const bytes = Buffer.from(await res.arrayBuffer());
    await writeFile(bytesFile, bytes);
    await save("ok");
    return bytes;
  }
  if (res && (res.status === 404 || res.status === 410)) {
    await save("missing");
    return undefined;
  }
  return kept;
}

async function writeSize(
  bytes: Buffer,
  size: { width: number; height: number },
  quality: number,
): Promise<string> {
  const dir = join(remoteCacheDir(), "out");
  const name = `${sha(bytes, `${size.width}x${size.height}q${quality}`)}.webp`;
  const file = join(dir, name);
  if (existsSync(file)) {
    const now = new Date();
    await utimes(file, now, now).catch(() => {});
  } else {
    await mkdir(dir, { recursive: true });
    const webp = await sharp(bytes, { failOn: "none" })
      .rotate()
      .resize(size.width, size.height, { fit: "cover" })
      .webp({ quality })
      .toBuffer();
    await writeFile(file, webp);
  }
  return `${remoteBase}${name}`;
}

export async function processImage(
  bytes: Buffer,
  options: RemoteImageOptions,
): Promise<RemoteImage | undefined> {
  const { width, height, quality = 72, accept } = options;
  if (accept) {
    const meta = await sharp(bytes, { failOn: "none" })
      .metadata()
      .catch(() => undefined);
    if (!meta || !accept(meta)) return undefined;
  }
  const widths = [...new Set(options.widths ?? [width])].sort((a, b) => a - b);
  const files: { src: string; width: number }[] = [];
  for (const w of widths) {
    const h = Math.round((height * w) / width);
    files.push({ src: await writeSize(bytes, { width: w, height: h }, quality), width: w });
  }
  const largest = files[files.length - 1];
  if (!largest) return undefined;
  return {
    src: largest.src,
    ...(files.length > 1 ? { srcset: srcsetOf(files) } : {}),
    width,
    height,
  };
}

const memo = new Map<string, Promise<RemoteImage | undefined>>();

export function remoteImage(
  url: string,
  options: RemoteImageOptions,
): Promise<RemoteImage | undefined> {
  const key = JSON.stringify([url, options.width, options.height, options.widths, options.quality]);
  let found = memo.get(key);
  if (!found) {
    found = fetchSource(url)
      .then((bytes) => (bytes ? processImage(bytes, options) : undefined))
      .catch(() => undefined);
    memo.set(key, found);
  }
  return found;
}

export function localImage(
  file: string,
  options: RemoteImageOptions,
): Promise<RemoteImage | undefined> {
  const key = JSON.stringify([`file:${file}`, options.width, options.height, options.widths]);
  let found = memo.get(key);
  if (!found) {
    found = readFile(file)
      .then((bytes) => processImage(bytes, options))
      .catch(() => undefined);
    memo.set(key, found);
  }
  return found;
}

export function youtubeStill(id: string): Promise<RemoteImage | undefined> {
  return remoteImage(`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`, {
    width: 480,
    height: 270,
    widths: [320, 480],
    // A missing video gives a 120x90 grey frame (404, sometimes 200). Real stills are 480x360, and
    // black frames or bare name tags are under 5 kB.
    accept: (meta) => (meta.width ?? 0) >= 320 && (meta.size ?? 0) >= 5000,
  });
}

export function videoStill(video: {
  provider?: string;
  id?: string;
}): Promise<RemoteImage | undefined> {
  return video.provider === "youtube" && video.id
    ? youtubeStill(video.id)
    : Promise.resolve(undefined);
}

export async function videoCardStill(video: {
  provider?: string;
  id?: string;
}): Promise<RemoteImage | undefined> {
  if (video.provider !== "youtube" || !video.id) return undefined;
  const base = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}`;
  const real = (width: number) => (meta: Metadata) =>
    (meta.width ?? 0) >= width && (meta.size ?? 0) >= 5000;
  return (
    (await remoteImage(`${base}/maxresdefault.jpg`, {
      width: 1200,
      height: 630,
      accept: real(1200),
    })) ??
    (await remoteImage(`${base}/sddefault.jpg`, { width: 640, height: 336, accept: real(640) })) ??
    (await youtubeStill(video.id))
  );
}

const avatarOptions = (px: number): RemoteImageOptions => ({
  width: px,
  height: px,
  widths: [px * 2, px * 3],
  quality: 80,
});

export function githubAvatar(login: string, px: number): Promise<RemoteImage | undefined> {
  return remoteImage(
    `https://github.com/${encodeURIComponent(login)}.png?size=${px * 3}`,
    avatarOptions(px),
  );
}

export function fileAvatar(file: string, px: number): Promise<RemoteImage | undefined> {
  return localImage(file, avatarOptions(px));
}
