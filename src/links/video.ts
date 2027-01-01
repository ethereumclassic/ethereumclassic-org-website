// Keep this pure string code, since the client player, the video pages, the twins and the archive
// rewrite share it.

import type { videoProviders } from "../schemas/fields";

type VideoProvider = (typeof videoProviders)[number];

export interface VideoRef {
  provider: string;
  id: string;
  instance?: string;
  offset?: number;
  url?: string;
}

export const providerNames: Record<string, string> = {
  youtube: "YouTube",
  odysee: "Odysee",
  peertube: "PeerTube",
  "x-space": "X",
} satisfies Record<VideoProvider, string>;

export function watchUrl({ provider, id, instance, offset, url }: VideoRef): string | undefined {
  if (url) return url;
  const at = offset ? offset : undefined;
  switch (provider) {
    case "youtube":
      return `https://www.youtube.com/watch?v=${encodeURIComponent(id)}${at ? `&t=${at}s` : ""}`;
    case "odysee":
      return `https://odysee.com/${id}`;
    case "peertube":
      return instance ? `${instance.replace(/\/+$/, "")}/w/${encodeURIComponent(id)}` : undefined;
    case "x-space":
      return `https://x.com/i/spaces/${encodeURIComponent(id)}`;
    default:
      return undefined;
  }
}

export function embedUrl({ provider, id, instance, offset }: VideoRef): string | undefined {
  switch (provider) {
    case "youtube":
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1${offset ? `&start=${offset}` : ""}`;
    case "odysee":
      return `https://odysee.com/$/embed/${id}?autoplay=true`;
    case "peertube":
      return instance
        ? `${instance.replace(/\/+$/, "")}/videos/embed/${encodeURIComponent(id)}?autoplay=1${offset ? `&start=${offset}s` : ""}`
        : undefined;
    default:
      return undefined;
  }
}

export function thumbnailUrl({ provider, id }: VideoRef): string | undefined {
  return provider === "youtube"
    ? `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`
    : undefined;
}
