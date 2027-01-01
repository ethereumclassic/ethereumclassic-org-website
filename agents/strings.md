# Strings

Translate the interface strings of one locale, the words of the templates and the landing page.

## Steps

1. Run `pnpm agent:prepare strings --locale <code>`. The work list names every key the locale lacks or whose English changed since the lock recorded it, with the English, the current translation and the file to edit.
2. Edit the files it names. For a changed key, compare the English with the current translation and rewrite the translation so it says what the English says now.
3. Run `pnpm agent:check strings --locale <code>` and fix what it reports. A passing check records each key in `i18n/<code>.lock.json`, so the next work list leaves it out.

## Where the Strings Live

`src/i18n/ui-<code>.ts` holds four blocks (`ui`, `wiki`, `news`, `pages`), partial copies of the English in `src/i18n/ui.ts`, `ui-wiki.ts`, `ui-news.ts` and `ui-pages.ts`. `src/i18n/landing-<code>.ts` is a partial copy of `src/i18n/landing.ts`. Japanese and Hebrew keep full copies, the `ui` block in `ui-ja.ts` and `ui-he.ts`, the landing page in `landing-ja.ts` and `landing-he.ts`, and the other blocks as the `ja` and `he` tables beside the English in `ui-wiki.ts`, `ui-news.ts` and `ui-pages.ts`. Never edit the English tables.

## Rules

- Keep the keys, the `{placeholder}` names and the `[[claim]]` brackets.
- Write a function where the English has one, with the same parameters, and a list with as many items as the English list.
- A key left out reads in English and stays on the work list. To keep the English on purpose, such as a name or a unit, write the English value.
- `relationLabels`, `credits.roles` and `values` are open maps. A key there that the English table lacks reads the key itself in English.
- Remove keys the work list says the English no longer has.
