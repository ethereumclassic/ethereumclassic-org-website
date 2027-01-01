// No card is drawn per page or per locale, since that came to some 35,000 PNGs a build.

import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
import { videoCardStill } from "../images/remote";
import { type OgImage, ogSize, siteCardImage } from "./paths";

export function ogSizeOf(image: { width: number; height: number }): {
  width: number;
  height: number;
} {
  const ratio = ogSize.width / ogSize.height;
  const width = Math.floor(Math.min(ogSize.width, image.width, image.height * ratio));
  return { width, height: Math.round(width / ratio) };
}

export async function ogImageOf(image: ImageMetadata | undefined): Promise<OgImage> {
  if (!image || image.format === "svg") return siteCardImage;
  const size = ogSizeOf(image);
  const out = await getImage({ src: image, ...size, fit: "cover", format: "jpg", quality: 80 });
  return { src: out.src, ...size };
}

export async function ogImageOfVideo(
  video: { provider?: string; id?: string } | undefined,
): Promise<OgImage> {
  const still = video && (await videoCardStill(video));
  return still ? { src: still.src, width: still.width, height: still.height } : siteCardImage;
}
