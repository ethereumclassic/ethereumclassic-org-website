# Extract

Propose what each blog post in the work list is about, which entities it mentions, `[[links]]` at the first mention of each, and entities the wiki lacks. A person reviews every proposal before it merges.

## Steps

1. Run `pnpm agent:prepare extract` (add `--limit`, `--since` or `--ids`). It writes `.agent/work/extract/work.md` and `entities.tsv`.
2. Read each post in full. The work list names the entities whose names already appear in it, which is a starting point, not the answer.
3. Edit the post's `index.md` as described below.
4. Add any missing entity to `.agent/out/extract-candidates.yaml`.
5. Run `pnpm agent:check extract` and fix what it reports, or run it with `--drop-failed`.

## What to Write

In the post's frontmatter set two fields.

- `about`, one to three ids the post is mainly about.
- `mentions`, ids the post names or discusses in passing. An id is never in both lists.

In the body wrap the first mention of an entity in a link, `[[core-geth|Core-Geth]]`, keeping the words exactly as written. Link each entity once. Leave headings, code, existing links and directive lines (`::video{...}`) alone.

Candidates are entities a post discusses that `entities.tsv` lacks under any title or alias.

```yaml
- name: Ethereum Classic Labs Accelerator
  type: org
  reason: Ran the 2019 accelerator cohort the post announces.
  posts: [2019-03-01-etc-labs-accelerator]
```

## Rules

- Change only `about`, `mentions` and the added links. The check compares the body with every link unwrapped to its words, so any other edit fails.
- Every id must exist in `entities.tsv`.
- Search the catalogue for a name and its aliases before proposing a candidate. The check rejects a candidate whose name an entity already claims, because extraction tends to create duplicates.
- Reasons are one line, plain English, no em dashes or semicolons.
