import { plainText } from "./twin";

export const descriptionLength = 160;

const notProse = /^(#|::|!\[|<|```|~~~|\||>|-{3,}|\*{3,}|_{3,}|import\s|export\s)/;

export function firstParagraph(markdown: string): string | undefined {
  let fence = false;
  for (const block of markdown.replace(/\r\n/g, "\n").split(/\n\s*\n/)) {
    const text = block.trim();
    if (!text) continue;
    const fences = text.match(/^(```|~~~)/gm)?.length ?? 0;
    if (fence) {
      if (fences % 2 === 1) fence = false;
      continue;
    }
    if (/^(```|~~~)/.test(text)) {
      if (fences % 2 === 1) fence = true;
      continue;
    }
    if (notProse.test(text)) continue;
    if (/^([-*+]|\d+\.)\s/.test(text)) continue;
    const words = plainText(
      text.replace(/!?\[[^\]]*\]\([^)]*\)/g, "").replace(/<?https?:\/\/\S+/g, ""),
    );
    if (!/[\p{L}\p{N}]/u.test(words) || /:$/.test(words)) continue;
    const plain = plainText(text);
    if (plain) return plain;
  }
  return undefined;
}

export function truncate(text: string, max = descriptionLength): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > max / 2 ? cut.slice(0, space) : cut).replace(/[\s,;:.]+$/, "")}…`;
}

export function describePage(summary: string | undefined, body: string): string | undefined {
  if (summary) return plainText(summary);
  const first = firstParagraph(body);
  return first ? truncate(first) : undefined;
}
