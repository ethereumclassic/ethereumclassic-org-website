# Contributing

Every page on the site comes from a file in [content/](content). A fix to a page, a new project or a new post is a change to those files, sent as a pull request. The rules behind the layout are in [docs/content.md](docs/content.md).

## The Quickest Way

Every entity page, post and video ends with a Contribute box. Edit it on GitHub opens that page's own file in GitHub's editor, and report a problem opens a new issue with the page's title, address and file already filled in. If you would rather talk it through first, the community channels are listed at [/channels/](https://ethereumclassic.org/channels/).

Netlify builds a deploy preview for every pull request, so you can see the change on a real copy of the site before it is merged. Previews carry `X-Robots-Tag: noindex` and stay out of search engines.

## Where Things Live

The site is a graph of entities with stable ids rather than a menu tree. Posts, videos, news links and resources point at the entities they are about, and backlinks, see also lists and hub listings are computed from that, so nobody maintains them by hand.

| What | Where |
| --- | --- |
| Entities (projects, people, orgs, forks, ECIPs, concepts, essays, guides, FAQs, events, networks, hubs) | `content/wiki/<type>/<id>/index.md`, one folder each, rendered at `/<id>/` |
| Blog posts | `content/blog/YYYY-MM-DD-slug/index.md`, with their images beside them |
| Videos | `content/videos/`, one YAML file each |
| News links | `content/news/`, one YAML file each |
| Resources (curated external articles, videos and tools) | `content/resources/`, one YAML file each |
| Feed sources and moderation | `content/feeds/sources/` and `content/feeds/hidden/` |
| The announcement bar | [content/announcement.yaml](content/announcement.yaml), off unless it says `enabled: true` |
| Machine data (metrics, traffic, link archive records) | `content/data/`, written by the batch only |

Every record is its own file, so two people adding two things never edit the same file. Membership is never listed on the parent. A project says which categories it is in, a guide says which course it is part of, and the build works out the rest. The one exception is a hub's `featured` list.

Inside a page folder, people write `index.md`. The bots write the sidecars, `credits.yaml` for who worked on the page and `data.yaml` for fields they keep current (a latest release, a last reviewed date). Leave those two to the bots unless you are adding a credit by hand, such as a reviewer or an illustrator. Folders marked `managed:` (the community calls) are written whole by their feed, so corrections go to the source.

## Ids and Links

An id is lowercase kebab-case ASCII, unique across every type and never reused. Natural keys win (`ecip-1099`, `thanos`, `core-geth`). A renamed entity keeps its id and gains an alias.

Link to another page inline with `[[id]]`, `[[id|text]]` or `[[id#heading]]`. The build fills in the localised title and the right address. Typed relations (`maintainedBy`, `implements`, `partOf` and the rest in `src/graph/relations.ts`) go in frontmatter on one side only, and the build shows the inverse on the other page.

The build fails on an unknown id, a duplicate alias or a misspelled frontmatter key, and says which file and field. A link to an id that does not exist yet is fixed by adding a stub for it, a folder with `status: stub`, which the site shows with a request for content.

## Adding an Entity

```sh
pnpm new project emerald
```

This writes `content/wiki/projects/emerald/index.md` from the project template. Fill in the frontmatter and the body and the next build picks it up. Nothing else needs registering. The page appears at `/emerald/`, and the hubs, search, the sitemap, the Markdown twin, the OG card and the JSON-LD follow from the same file.

Projects take a `categories` list (`[wallet]`, `[pool, explorer]`) and an optional block per category for fields such as pool fees or RPC endpoints. The schemas in `src/schemas/` are strict, and `pnpm schemas` writes a JSON Schema per type into `generated/schemas/` for editor completion.

A new type, project category or relation is a code change, reviewed like code.

## Translations

`src/i18n/locales.ts` has 21 locales, and 17 of them are switched on. Portuguese, Turkish, Vietnamese and Cantonese are off until they have more translated pages, and their addresses go to the English pages meanwhile. A translation is an `index.<locale>.md` beside the English file carrying only the translatable fields. Anything it leaves out, and any page without one, falls back to English. Interface strings live in `src/i18n/`. `NEOCLASSIC_LOCALES=en pnpm build` builds one language in a fraction of the time, and a release takes the full build.

## Model Jobs Run Locally

The jobs that need judgment (tagging news, the weekly link pass, extracting entities from posts, translation) can each be run from a checkout with your own agent and subscription. Each job has three parts in the repo.

1. Prepare, `pnpm agent:prepare <job>`, writes the work list to `.agent/work/<job>/`.
2. The brief, `agents/<job>.md`, says what to read, what to write and the rules, in plain Markdown that any agent or a person can follow.
3. Check, `pnpm agent:check <job>`, confirms that only the allowed files and fields changed and that ids, links and schemas survived. `--drop-failed` puts failing items back.

`pnpm agent <job>` prepares the work and prints the brief for your agent to pick up. `pnpm agent <job> --api` works the list unattended with a key from the environment, and without a key it does the part that needs no model. The output is ordinary files in the working tree, so a run ends as a normal pull request that a person reviews. The jobs and what each writes are listed in [agents/README.md](agents/README.md).

## Before You Open a Pull Request

```sh
pnpm install
pnpm dev            # http://localhost:4321
pnpm check:static   # biome, astro check and tsc
pnpm test:unit
```

The build itself never calls a model, and a change that passes these checks and builds on the deploy preview is ready for review. The [README](README.md) lists every other command.

By taking part you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).
