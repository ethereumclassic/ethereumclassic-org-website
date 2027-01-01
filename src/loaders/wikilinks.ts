import { type ContentIndex, resolveId, titleIn } from "../graph/index-scan";
import { escapeHtml } from "../html";
import { entityUrl } from "../links/page-path";
import { headingSlug } from "../markdown/heading-ids";
import { escapeMarkdown, mapWikilinks } from "./wikilink-syntax";

export interface RewriteResult {
  markdown: string;
  links: string[];
}

export interface RewriteOptions {
  index: ContentIndex;
  locale: string;
  file: string;
}

export function didYouMean(id: string, index: ContentIndex): string {
  const named = index.names.get(id.toLowerCase());
  return named ? ` Did you mean ${named.map((n) => `[[${n}]]`).join(" or ")}?` : "";
}

function stubLink(text: string, href: string): string {
  return `<a href="${escapeHtml(href)}" class="stub-link" data-stub="">${escapeHtml(text)}</a>`;
}

export function rewriteWikilinks(markdown: string, options: RewriteOptions): RewriteResult {
  const { index, locale, file } = options;
  const links: string[] = [];
  const seen = new Set<string>();
  const rewritten = mapWikilinks(markdown, ({ id, heading, text }) => {
    const resolved = resolveId(index, id);
    if (!resolved) {
      throw new Error(`${file}: [[${id}]] links to an unknown id.${didYouMean(id, index)}`);
    }
    const { entry: target, question } = resolved;
    if (!seen.has(target.id)) {
      seen.add(target.id);
      links.push(target.id);
    }
    const fragment = heading ? headingSlug(heading) : question?.id;
    const href = `${entityUrl(target.id, locale)}${fragment ? `#${fragment}` : ""}`;
    const shown = text || titleIn(question ?? target, locale);
    if (target.status === "stub") return stubLink(shown, href);
    return `[${escapeMarkdown(shown)}](${href})`;
  });
  return { markdown: rewritten, links };
}
