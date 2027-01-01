import type { ReactNode } from "react";
import { localizePath } from "../../i18n/paths";

const inlinePattern =
  /(`+)([^`]+?)\1|\[([^\]]+)\]\(([^)\s]+)\)|\*\*(?=\S)([\s\S]+?)\*\*|__(?=\S)([\s\S]+?)__|\*(?=[^\s*])([^*]+?)\*|(?<![\p{L}\p{N}])_(?=[^\s_])([^_]+?)_(?![\p{L}\p{N}])/u;

const hrefIn = (href: string, locale?: string) =>
  locale && /^\/([\w/-]+\/)?(#.*)?$/.test(href) ? localizePath(href, locale) : href;

function inline(text: string, key: string, locale?: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let rest = text;
  let n = 0;
  while (rest) {
    const match = rest.match(inlinePattern);
    if (!match || match.index === undefined) {
      parts.push(rest);
      break;
    }
    if (match.index > 0) parts.push(rest.slice(0, match.index));
    const k = `${key}.${n++}`;
    const [, , code, label, href, strong, strongU, em, emU] = match;
    if (code !== undefined) parts.push(<code key={k}>{code.trim()}</code>);
    else if (label !== undefined && href !== undefined) {
      parts.push(
        <a
          key={k}
          href={hrefIn(href, locale)}
          rel={/^https?:\/\//.test(href) ? "noopener" : undefined}
        >
          {inline(label, k, locale)}
        </a>,
      );
    } else if ((strong ?? strongU) !== undefined) {
      parts.push(<strong key={k}>{inline(strong ?? strongU ?? "", k, locale)}</strong>);
    } else parts.push(<em key={k}>{inline(em ?? emU ?? "", k, locale)}</em>);
    rest = rest.slice(match.index + match[0].length);
  }
  return parts;
}

export function InlineMarkdown({ text, locale }: { text: string; locale?: string }) {
  return <>{inline(text, "m", locale)}</>;
}
