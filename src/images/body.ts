export const bodyWidths = [480, 960, 1440];

/** Without a width, Astro also makes a copy at the original size. */
export const fallbackWidth = (width: number): number => Math.min(width, Math.max(...bodyWidths));

/** Must match the --container-measure token. */
const measure = "45rem";

export function bodySizes(width: number): string {
  return `(min-width: ${measure}) min(${measure}, ${width}px), min(100vw, ${width}px)`;
}

/**
 * Astro's image marker puts src on AVIF <source> elements that have a srcset, which Chrome reports
 * as deprecated. Video and audio sources keep their src.
 */
export function withoutSourceSrc(html: string): string {
  return html.replace(/<source\b[^>]*>/g, (tag) =>
    / srcset="/.test(tag) ? tag.replace(/ src="[^"]*"/, "") : tag,
  );
}
