# Agent Jobs

Each file here is the brief for one model job. A brief assumes nothing about who works it. Claude Code, Codex, Cursor, Copilot CLI, Aider and a person with a text editor all follow the same steps.

Every job has three parts.

1. Prepare, `pnpm agent:prepare <job>`, writes the work list to `.agent/work/<job>/work.md`.
2. The brief in this folder says what to read, what to write and the rules.
3. Check, `pnpm agent:check <job>`, confirms that only the allowed files and fields changed (an edit anywhere else in the checkout fails too) and that ids, links and schemas survived. `--drop-failed` puts every failing item back the way prepare found it.

Prepare refuses to run over content with unchecked changes, since it would take them as the state to check against. Commit or drop them first, or pass `--force` to start over from the tree as it is.

`pnpm agent <job>` prepares and prints the brief for a harness to pick up. `pnpm agent <job> --api` works the list unattended with the model named in the environment (see [scripts/lib/llm.ts](../scripts/lib/llm.ts)), and without any key it does the part that needs no model.

| Job | Brief | What it writes | Without a key |
|---|---|---|---|
| tag-news | [tag-news.md](tag-news.md) | `about` and `summary` on news links, hide proposals | nothing, items stay untagged, the names in each title go to a report |
| links | [links.md](links.md) | moved addresses in citing pages, archive record status | the list of dead links |
| extract | [extract.md](extract.md) | `about`, `mentions` and `[[links]]` on posts, new entity candidates | the names found in each post |
| translate | [translate.md](translate.md) | `index.<locale>.md` beside a page | the list of pages that need translating |
| strings | [strings.md](strings.md) | the interface strings of one locale in `src/i18n/` | the list of strings that need work, `--api` cannot work this one |

The output is ordinary files in the working tree, so a run ends as a normal pull request that a person reviews and merges.
