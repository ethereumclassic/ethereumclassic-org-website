// Plain React text, so nothing in a title can become markup.

import { markWords } from "./search-model";

export function MarkedTitle({ title, query }: { title: string; query?: string }) {
  if (!query) return <>{title}</>;
  return (
    <>
      {markWords(title, query).map((part, i) =>
        part.mark ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: the parts never reorder.
          <mark key={i}>{part.text}</mark>
        ) : (
          part.text
        ),
      )}
    </>
  );
}
