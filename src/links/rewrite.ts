import { decodeEntities, escapeHtml, escapeText } from "../html";
import type { Ui } from "../i18n/ui";
import {
  type ArchiveRecord,
  archiveKey,
  marksDead,
  snapshotDate,
  swapsToSnapshot,
} from "./archive";
import { watchUrl } from "./video";

export type Lookup = (url: string) => ArchiveRecord | undefined;

export interface RewriteCounts {
  swapped: number;
  dead: number;
  sources: number;
  videos: number;
}

export function videoKey(provider: string, id: string): string | undefined {
  return provider === "youtube" || provider === "odysee" ? watchUrl({ provider, id }) : undefined;
}

function attr(tag: string, name: string): string | undefined {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"));
  return m ? decodeEntities(m[1] ?? m[2] ?? "") : undefined;
}

function setAttr(tag: string, name: string, value: string): string {
  const pattern = new RegExp(`\\s${name}\\s*=\\s*(?:"[^"]*"|'[^']*')`, "i");
  const written = ` ${name}="${escapeHtml(value)}"`;
  if (pattern.test(tag)) return tag.replace(pattern, () => written);
  return tag.replace(/\s*\/?>$/, (end) => `${written}${end.trim() === "/>" ? " />" : ">"}`);
}

function dropAttr(tag: string, name: string): string {
  return tag.replace(new RegExp(`\\s${name}\\s*=\\s*(?:"[^"]*"|'[^']*')`, "i"), "");
}

const mark = (text: string, tone = "") =>
  `<small class="archive-mark whitespace-nowrap${tone}" data-pagefind-ignore>(${escapeText(text)})</small>`;

/** A tile is one link, so its mark goes inside, where the tile's border is. */
function marked(anchor: string, text: string): string {
  if (!/\sdata-row-title\b/.test(anchor)) return `${anchor} ${mark(text)}`;
  return anchor.replace(/<\/a\s*>$/i, (end) => ` ${mark(text, " text-meta text-dim")}${end}`);
}

const anchorPattern = /<a\b[^>]*>[\s\S]*?<\/a\s*>/gi;

function withFragment(snapshot: string, href: string): string {
  const hash = href.indexOf("#");
  return hash === -1 || snapshot.includes("#") ? snapshot : snapshot + href.slice(hash);
}

function archivedLabel(t: Ui, record: ArchiveRecord): string {
  const date = record.snapshotAt ?? (record.snapshot ? snapshotDate(record.snapshot) : undefined);
  return date ? `${t.archive.archived} ${date}` : t.archive.archived;
}

function swapAnchor(anchor: string, url: string, record: ArchiveRecord, t: Ui): string {
  const open = anchor.match(/^<a\b[^>]*>/i)?.[0] ?? "";
  let tag = setAttr(open, "href", record.snapshot ? withFragment(record.snapshot, url) : url);
  const title = attr(open, "title");
  if (title !== undefined) tag = setAttr(tag, "data-original-title", title);
  tag = setAttr(tag, "title", `${t.archive.originalTitle}: ${url}`);
  tag = setAttr(tag, "data-original", url);
  tag = setAttr(tag, "data-archived", record.status);
  return tag + anchor.slice(open.length);
}

function rewriteAnchors(
  html: string,
  lookup: Lookup,
  t: Ui,
  counts: RewriteCounts,
  inSources: boolean,
): string {
  return html.replace(anchorPattern, (anchor) => {
    const open = anchor.match(/^<a\b[^>]*>/i)?.[0] ?? "";
    if (/\sdata-(archived|video-link|archive-link)\b/i.test(open)) return anchor;
    const href = attr(open, "href");
    if (!href || !/^https?:\/\//i.test(href)) return anchor;
    const url = archiveKey(href);
    const record = lookup(url);
    if (!record) return anchor;
    if (swapsToSnapshot(record)) {
      if (inSources) counts.sources++;
      else counts.swapped++;
      const swapped = swapAnchor(anchor, href, record, t);
      if (!inSources) return marked(swapped, archivedLabel(t, record));
      return `${swapped} ${mark(archivedLabel(t, record))} <a href="${escapeHtml(href)}" rel="noopener" data-archive-link class="archive-link">${escapeText(t.archive.original)}</a>`;
    }
    if (marksDead(record)) {
      counts.dead++;
      return marked(anchor, t.archive.dead);
    }
    if (inSources && record.snapshot) {
      counts.sources++;
      return `${anchor} <a href="${escapeHtml(withFragment(record.snapshot, href))}" rel="noopener" data-archive-link class="archive-link" data-pagefind-ignore>${escapeText(archivedLabel(t, record))}</a>`;
    }
    return anchor;
  });
}

function rewriteVideos(html: string, lookup: Lookup, t: Ui, counts: RewriteCounts): string {
  return html.replace(
    /<figure\b[^>]*data-directive="video"[^>]*>[\s\S]*?<\/figure>/gi,
    (figure) => {
      const open = figure.match(/^<figure\b[^>]*>/i)?.[0] ?? "";
      const provider = attr(open, "data-provider") ?? "";
      const id = attr(open, "data-video-id") ?? "";
      const key = videoKey(provider, id);
      const record = key ? lookup(key) : undefined;
      if (record?.status !== "dead") return figure;
      counts.videos++;
      const embed = attr(open, "data-embed");
      let tag = dropAttr(open, "data-embed");
      if (embed !== undefined) tag = setAttr(tag, "data-embed-gone", embed);
      tag = setAttr(tag, "data-unavailable", "");
      let body = figure.slice(open.length, -"</figure>".length);
      if (record.snapshot) {
        const snapshot = record.snapshot;
        body = body.replace(/<a\b[^>]*data-video-link[^>]*>/i, (a) =>
          setAttr(setAttr(a, "data-original", attr(a, "href") ?? ""), "href", snapshot),
        );
      }
      const archived = record.snapshot
        ? ` <a href="${escapeHtml(record.snapshot)}" rel="noopener" data-archive-link>${escapeText(t.archive.archivedPage)}</a>`
        : "";
      const note = `<p class="video-unavailable" data-pagefind-ignore>${escapeText(t.archive.videoGone)}${archived}</p>`;
      return `${tag}${body}${note}</figure>`;
    },
  );
}

/**
 * A page reused by an incremental build may carry the last build's swaps, and a link that came
 * back to life has to lose them.
 */
export function undoRewrite(html: string): string {
  return html
    .replace(/ <small class="archive-mark[^"]*" data-pagefind-ignore>[^<]*<\/small>/g, "")
    .replace(/<p class="video-unavailable" data-pagefind-ignore>[\s\S]*?<\/p>/g, "")
    .replace(/ <a\b[^>]*\sdata-archive-link\b[^>]*>[^<]*<\/a>/g, "")
    .replace(/<a\b[^>]*\sdata-original="[^"]*"[^>]*>/gi, (tag) => {
      let out = setAttr(tag, "href", attr(tag, "data-original") ?? "");
      if (/\sdata-archived=/.test(out)) {
        const before = attr(out, "data-original-title");
        out = before === undefined ? dropAttr(out, "title") : setAttr(out, "title", before);
      }
      for (const name of ["data-original-title", "data-original", "data-archived"]) {
        out = dropAttr(out, name);
      }
      return out;
    })
    .replace(/<figure\b[^>]*\sdata-unavailable=""[^>]*>/gi, (tag) => {
      const embed = attr(tag, "data-embed-gone");
      let out = dropAttr(dropAttr(tag, "data-unavailable"), "data-embed-gone");
      if (embed !== undefined) out = out.replace(/\s*>$/, ` data-embed="${escapeHtml(embed)}">`);
      return out;
    });
}

const sourcesPattern = /<section\b[^>]*data-section="sources"[^>]*>[\s\S]*?<\/section>/gi;

export function rewriteHtml(
  html: string,
  lookup: Lookup,
  t: Ui,
): { html: string; counts: RewriteCounts } {
  const counts: RewriteCounts = { swapped: 0, dead: 0, sources: 0, videos: 0 };
  let out = rewriteVideos(undoRewrite(html), lookup, t, counts);
  const parts: string[] = [];
  let last = 0;
  for (const m of out.matchAll(sourcesPattern)) {
    const start = m.index ?? 0;
    parts.push(rewriteAnchors(out.slice(last, start), lookup, t, counts, false));
    parts.push(rewriteAnchors(m[0], lookup, t, counts, true));
    last = start + m[0].length;
  }
  parts.push(rewriteAnchors(out.slice(last), lookup, t, counts, false));
  out = parts.join("");
  return { html: out, counts };
}
