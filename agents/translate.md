# Translate

Translate wiki pages and blog posts into one locale. Each translation is a file beside the English one, `index.<locale>.md`, with the translated fields in its frontmatter and the translated body under it.

## Steps

1. Run `pnpm agent:prepare translate --locale <code>` (add `--scope wiki/projects`, `--ids <id>` or `--limit`). It lists every page with no translation in that locale, or whose English changed since its translation, or that has parts never translated. For each it names the fields to translate and what to do with the body. The list comes from `i18n/<code>.lock.json`, which records a hash of the English each translation was made from, field by field and section by section. `--fields caption,title` narrows the pass to those fields with no body, for text that a view reads from the entities, such as the landing page's circuit. The file then carries only those fields, and the check holds it to them.
2. For each page, read the English `index.md` and write the file the work list names. When the translation already exists, change only the fields and body sections the work list names and keep the rest as it is. A body marked current must stay exactly as it is.
3. Run `pnpm agent:check translate --locale <code>` and fix what it reports, or run it with `--drop-failed`. A passing check stamps each written page in the lock, so the next work list leaves it out.

When a page on the list needs no new translation, because the English change was a typo or a link, leave the file alone and run `pnpm i18n stamp --locale <code> --pages <id>`. `pnpm i18n status` shows where every locale stands.

## What to Write

```markdown
---
title: <translated title, or leave it out to keep the English one>
summary: <translated summary>
translation: machine
---

<translated body>
```

- Only the fields the work list names may appear, plus `translation: machine`. Leave a field out to keep its English value, which suits proper nouns such as a fork or client name.
- A hub's `sections` holds one item per English section with only a `title`, in the same order.
- Translate the whole body when the English page has one.

## Rules

- Keep every `[[id]]` and `[[id#heading]]` target exactly. Translate only the text after `|`.
- Keep directive lines (`::video{...}`, `::list{...}`, `::see-also{...}`), code blocks, inline code and link addresses exactly as they are.
- Keep a heading's id exactly, the `{#how-many-confirmations}` after its text. On a FAQ page each heading is a question and the id is its address, so translate the question and leave the id.
- Keep the same headings at the same levels.
- Keep numbers, block heights, dates and addresses unchanged.
- Never overwrite a file marked `translation: human`. The work list leaves those out.
- Write natural prose in the target language, not word for word. Technical terms that the community uses in English (hard fork, ECIP, mainnet) can stay in English when that is common usage.

## Interface Strings

The words of the templates and the landing page live in code, one pair of files per locale. `src/i18n/ui-<code>.ts` holds four blocks (`ui`, `wiki`, `news`, `pages`), partial copies of the English in `src/i18n/ui.ts`, `ui-wiki.ts`, `ui-news.ts` and `ui-pages.ts`. `src/i18n/landing-<code>.ts` is a partial copy of `src/i18n/landing.ts`. Both merge over the English field by field, so fill in what you translate and leave the rest out. Keep the keys, the `{placeholder}` names and the `[[claim]]` brackets, and write a function where the English has one. `src/i18n/ui-ja.ts` and `src/i18n/landing-ja.ts` are complete examples. `pnpm exec astro check` holds the shape to the English. The `strings` job lists the keys that need work, see [strings.md](strings.md).
