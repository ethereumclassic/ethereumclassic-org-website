export interface TocHeading {
  depth: number;
  slug: string;
  text: string;
}

export interface TocItem {
  slug: string;
  text: string;
  children: { slug: string; text: string }[];
}

export const tocMin = 2;

export function tocTree(headings: readonly TocHeading[]): TocItem[] {
  const out: TocItem[] = [];
  for (const h of headings) {
    if (h.depth === 2) out.push({ slug: h.slug, text: h.text, children: [] });
    else if (h.depth === 3) out.at(-1)?.children.push({ slug: h.slug, text: h.text });
  }
  return out;
}

/**
 * With no H2 `slug`, the extra entries are raised to H2 because tocTree drops an H3 with no H2
 * before it.
 */
export function withUnder(
  headings: readonly TocHeading[],
  slug: string | undefined,
  extra: readonly TocHeading[],
): TocHeading[] {
  if (extra.length === 0) return [...headings];
  const at = headings.findIndex((h) => h.depth === 2 && h.slug === slug);
  if (at < 0) return [...extra.map((h) => ({ ...h, depth: 2 })), ...headings];
  return [...headings.slice(0, at + 1), ...extra, ...headings.slice(at + 1)];
}

export function tocCount(items: readonly TocItem[]): number {
  return items.reduce((n, item) => n + 1 + item.children.length, 0);
}

export function hasToc(headings: readonly TocHeading[], min = tocMin): boolean {
  return tocCount(tocTree(headings)) >= min;
}
