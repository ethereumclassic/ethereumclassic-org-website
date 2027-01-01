export interface WikiLink {
  id: string;
  heading?: string;
  text?: string;
}

export interface FoundLink extends WikiLink {
  line: number;
}

const linkPattern = /(\\?)\[\[([^[\]|#\n]+?)(?:#([^[\]|\n]+?))?(?:\|([^[\]\n]+?))?\]\]/g;
const fencePattern = /^ {0,3}(`{3,}|~{3,})/;

export const escapeMarkdown = (text: string): string =>
  text.replace(/[\\[\]*_`<]/g, (c) => `\\${c}`);

function outsideCodeSpans(line: string, fn: (text: string) => string): string {
  let out = "";
  let i = 0;
  while (i < line.length) {
    const tick = line.indexOf("`", i);
    if (tick === -1) {
      out += fn(line.slice(i));
      break;
    }
    out += fn(line.slice(i, tick));
    let run = 1;
    while (line[tick + run] === "`") run++;
    const fence = "`".repeat(run);
    const close = line.indexOf(fence, tick + run);
    if (close === -1) {
      out += line.slice(tick);
      break;
    }
    out += line.slice(tick, close + run);
    i = close + run;
  }
  return out;
}

export function mapOutsideCode(
  markdown: string,
  replace: (text: string, line: number, start: boolean) => string,
): string {
  let fence: string | undefined;
  return markdown
    .split("\n")
    .map((line, i) => {
      const open = line.match(fencePattern)?.[1];
      if (fence) {
        if (open && open[0] === fence[0] && open.length >= fence.length) fence = undefined;
        return line;
      }
      if (open) {
        fence = open;
        return line;
      }
      let first = true;
      return outsideCodeSpans(line, (text) => {
        const start = first;
        first = false;
        return replace(text, i + 1, start);
      });
    })
    .join("\n");
}

export function mapWikilinks(markdown: string, replace: (link: FoundLink) => string): string {
  return mapOutsideCode(markdown, (text, line) =>
    text.replace(
      linkPattern,
      (match, escaped: string, rawId: string, heading?: string, label?: string) => {
        if (escaped) return match.slice(1);
        return replace({
          id: rawId.trim(),
          heading: heading?.trim(),
          text: label?.trim() || undefined,
          line,
        });
      },
    ),
  );
}

export function findWikilinks(markdown: string): FoundLink[] {
  const found: FoundLink[] = [];
  mapWikilinks(markdown, (link) => {
    found.push(link);
    return "";
  });
  return found;
}
