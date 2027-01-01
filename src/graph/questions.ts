import { type BodyHeading, bodyHeadings, headingIds } from "../markdown/heading-ids";

export interface QuestionSection {
  id: string;
  title: string;
  explicit: boolean;
  answer: string;
  line: number;
}

export function questionSections(body: string): QuestionSection[] {
  const headings = bodyHeadings(body);
  if (headings.length === 0) return [];
  const ids = headingIds(headings);
  const top = Math.min(...headings.map((h) => h.depth));
  const lines = body.split("\n");
  const questions = headings
    .map((heading, i) => ({ heading, id: ids[i] ?? "" }))
    .filter(({ heading }) => heading.depth === top);
  return questions.map(({ heading, id }, i) => {
    const next: BodyHeading | undefined = questions[i + 1]?.heading;
    return {
      id,
      title: heading.text.trim(),
      explicit: heading.id !== undefined,
      answer: lines
        .slice(heading.line + 1, next ? next.line : lines.length)
        .join("\n")
        .trim(),
      line: heading.line + 1,
    };
  });
}

export interface QuestionEntry {
  id: string;
  titles: Record<string, string>;
}

/**
 * A translated heading is matched by its own {#id}, or by position when the translation has as
 * many questions as the English page.
 */
export function questionEntries(
  english: string,
  translations: Iterable<readonly [locale: string, body: string]>,
  defaultLocale: string,
): QuestionEntry[] {
  const sections = questionSections(english);
  const entries = sections.map((q) => ({ id: q.id, titles: { [defaultLocale]: q.title } }));
  const byId = new Map(entries.map((e) => [e.id, e]));
  for (const [locale, body] of translations) {
    const translated = questionSections(body);
    translated.forEach((q, i) => {
      const entry = q.explicit
        ? byId.get(q.id)
        : translated.length === sections.length
          ? entries[i]
          : undefined;
      if (entry && q.title) entry.titles[locale] = q.title;
    });
  }
  return entries;
}

export interface QuestionRef extends QuestionEntry {
  page: string;
}
