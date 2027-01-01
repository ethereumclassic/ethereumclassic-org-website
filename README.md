<p align="center">
  <a href="https://ethereumclassic.org">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-dark.svg">
      <img src=".github/assets/logo-light.svg" alt="Ethereum Classic logo" height="120">
    </picture>
  </a>
</p>

<h1 align="center">Ethereum Classic Website</h1>

<p align="center">
  The 2027 rebuild of <a href="https://ethereumclassic.org">ethereumclassic.org</a>, a community site about the original Ethereum chain.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT%20and%20CC0-168453" alt="License, MIT and CC0"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/pull%20requests-welcome-168453" alt="Pull requests welcome"></a>
  <a href="https://astro.build"><img src="https://img.shields.io/badge/built%20with-Astro-168453" alt="Built with Astro"></a>
  <a href="https://www.netlify.com"><img src="https://img.shields.io/badge/powered%20by-Netlify-168453" alt="Powered by Netlify"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick Start</a> ·
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="docs/README.md">Docs</a> ·
  <a href="SECURITY.md">Security</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/home-dark.webp">
  <img src=".github/assets/home-light.webp" alt="The front page, a dithered statue of Lady Justice beside the words Code is Law, with live price and network figures along the bottom">
</picture>

The site covers Ethereum Classic's clients, wallets, forks, ECIPs, people and history, along with a blog, news, videos and live network figures. Pages are Markdown and YAML files in [content/](content), built into a static site in 17 languages. Links between pages are typed, so backlinks, hub listings and the atlas are computed from the files.

## Table of Contents

- [Quick Start](#quick-start)
- [Contribute](#contribute)
- [Usage](#usage)
  - [Add a Page](#add-a-page)
  - [Work in Another Language](#work-in-another-language)
  - [Build and Preview](#build-and-preview)
  - [Run a Model Job](#run-a-model-job)
  - [Read the Site from a Script](#read-the-site-from-a-script)
- [Project Layout](#project-layout)
- [Commands](#commands)
- [Environment Variables](#environment-variables)
- [The Dev Server](#the-dev-server)
  - [Reading the Log](#reading-the-log)
  - [Dev Pages and the Lookbook](#dev-pages-and-the-lookbook)
- [Testing](#testing)
  - [Playwright on Nix](#playwright-on-nix)
- [Hosting](#hosting)
- [License and Credits](#license-and-credits)

## Quick Start

You need Node 22.23.4 or later on the 22 line (see [.nvmrc](.nvmrc), it is the oldest Node astro 7.4 accepts) and pnpm 12. `corepack enable` installs the pnpm version that [package.json](package.json) pins. From a checkout, run:

```sh
pnpm install
pnpm dev
```

With [Nix](https://nixos.org/download/) you need neither installed, since [nix/flake.nix](nix/flake.nix) brings the right Node and pnpm:

```sh
nix develop path:./nix                      # a shell with node and pnpm
nix develop path:./nix -c pnpm install      # or one command at a time
nix develop path:./nix -c pnpm dev          # the dev server
nix develop path:./nix -c pnpm dev --host   # the same, open to other machines on the network
```

Keep the `path:`, since Nix can't open a repo like this one, which names its objects by SHA-256. The shell is bash, and `-c zsh` at the end opens zsh. If Nix says that flakes are an experimental feature, add `experimental-features = nix-command flakes` to `~/.config/nix/nix.conf`. [nix/flake.lock](nix/flake.lock) pins the versions, and `nix flake update --flake path:./nix` moves them on.

The English site is then at http://localhost:4321. The first start renders every page and downloads the video stills, so it is slower than the ones after it.

## Contribute

Every page is a file in [content/](content), so fixing a page or adding a project, post or video is a pull request against those files. You don't need a local setup for a small fix. Each entity page, post and video ends with links that open its file in GitHub's editor or a new issue about it.

Every pull request gets a Netlify deploy preview, once a maintainer approves the build when it comes from a fork. A change to the build itself needs a code owner's review ([.github/CODEOWNERS](.github/CODEOWNERS)). The repo's settings on GitHub are in [docs/repo-config.md](docs/repo-config.md).

[CONTRIBUTING.md](CONTRIBUTING.md) explains where each kind of content lives, ids and `[[links]]`, and the checks to run before opening a pull request. Report a vulnerability the way [SECURITY.md](SECURITY.md) describes, never in a public issue. The [Code of Conduct](CODE_OF_CONDUCT.md) applies everywhere.

## Usage

### Add a Page

```sh
pnpm new project emerald
```

This writes `content/wiki/projects/emerald/index.md` as a stub, with every field the type accepts listed in the frontmatter. Fill it in and the page appears at `/emerald/`. Search, the hubs, the sitemap and the social card pick it up from the same file.

The types are `project`, `person`, `org`, `fork`, `ecip`, `concept`, `essay`, `guide`, `faq`, `event`, `network`, `hub` and `disambiguation`. Ids are lowercase kebab-case and unique across all of them.

Link to another page from any text with its id:

```md
[[core-geth]] implements [[ecip-1099|the Etchash upgrade]].
```

An unknown id or a misspelled field fails the build, with the file and field named. `pnpm schemas` writes a JSON Schema per type into `generated/schemas/` for completion in your editor.

### Work in Another Language

A translation is an `index.<locale>.md` beside the English file. Anything it leaves out falls back to English.

```sh
pnpm dev --locales en,ja         # serve English and Japanese
pnpm i18n status --locale ja     # what is missing or out of date in Japanese
```

The languages and which of them are switched on are in [src/i18n/locales.ts](src/i18n/locales.ts).

### Build and Preview

```sh
pnpm build        # static site in dist/, then the link and anchor check
pnpm serve:dist   # serve dist/ the way Netlify does, redirects included
```

Builds are incremental. The first build of each UTC day is a full one, and `NEOCLASSIC_FULL_BUILD=1` forces it. A full build in every language needs more memory than Node allows by default, so set `NODE_OPTIONS=--max-old-space-size=6144` as Netlify does, or build fewer languages:

```sh
NEOCLASSIC_LOCALES=en pnpm build
```

### Run a Model Job

News tagging, the link pass, extraction and translation run from a checkout with your own agent. The briefs are in [agents/](agents/README.md).

```sh
pnpm agent translate --locale de --limit 5   # prepare the work and print the brief
pnpm agent:check translate                   # check what your agent wrote
```

The output is ordinary files in the working tree, so a run ends as a normal pull request. The build never calls a model.

### Read the Site from a Script

The site publishes its content in forms a program can read.

| Address | What It Holds |
| --- | --- |
| `/<id>.md` | One page as Markdown, also served at `/<id>/` to a client that sends `Accept: text/markdown` |
| `/llms.txt` | Every entity page by type, with its summary |
| `/llms-full.txt` | The text of those pages in one file |
| `/entities.jsonl` | One JSON line per entity page |
| `/graph.json` | Every node and relation |
| `/schemas/<type>.json` | The JSON Schema of a type |
| `/rss.xml` | Posts and videos as RSS, `/rss-<locale>.xml` in other languages |
| `/live.json` | The current price and network figures |

```sh
curl -H 'Accept: text/markdown' http://localhost:4321/core-geth/
```

## Project Layout

| Folder | What Is in It |
| --- | --- |
| [content/](content) | Every page, post, video, news link and data file |
| [src/](src) | The Astro site, with its pages, components, styles and interface strings |
| [src/schemas/](src/schemas) | The schema of each content type |
| [src/loaders/](src/loaders) | The loaders that read `content/` |
| [src/live/](src/live) | The readers behind the live figures |
| [scripts/](scripts) | The code behind the `pnpm` commands |
| [agents/](agents/README.md) | The briefs for the model jobs |
| [netlify/](netlify) | Functions, Edge Functions and the build cache plugin |
| [tests/](tests) | Unit tests, smoke tests and their fixtures |
| [i18n/](i18n) | What each translation was made from, so the jobs know what is out of date |

[docs/](docs/README.md) explains the parts of the site that are not obvious from the code.

Content is read from `content/`, or wherever `NEOCLASSIC_CONTENT` points. Our own loaders load every collection from the schema registry in [src/schemas/index.ts](src/schemas/index.ts).

## Commands

| Command | What It Does |
| --- | --- |
| `pnpm dev` | Dev server on http://localhost:4321 with the English pages, `--locales` for more |
| `pnpm build` | Static site in `dist/`, then the link and anchor check |
| `pnpm preview` | Serve `dist/` with Astro's own server |
| `pnpm serve:dist` | Serve `dist/` the way Netlify does, `_redirects` included |
| `pnpm check` | `check:static`, `test:unit`, then the Playwright tests |
| `pnpm check:static` | Biome, `astro check` and `tsc --noEmit` |
| `pnpm check:content` | The fields, ids and relations in `content/`, without a build |
| `pnpm test:unit` | The import and data scripts, with every source mocked |
| `pnpm test` | Playwright smoke tests, builds and serves `dist/` first |
| `pnpm format` | Format the code with Biome |
| `pnpm new <type> <id>` | Start a page from its type's template |
| `pnpm schemas` | JSON Schema per type, locale file and record into `generated/schemas/` |
| `pnpm i18n status` | Where each language stands against the English |
| `pnpm agent <job>` | Prepare a model job and print its brief, `--api` works it unattended |

<details>
<summary>Maintainer commands</summary>

Each script starts with a comment that lists its options.

| Command | What It Does |
| --- | --- |
| `pnpm agent:prepare <job>` | Write the work list to `.agent/work/<job>/`, refuses unchecked content edits unless `--force` |
| `pnpm agent:check <job>` | Check a job's output, `--drop-failed` puts failing items back |
| `pnpm batch` | The daily machine-data run, `--commit` makes the one `Batch:` commit, `--only` picks steps, see [docs/upkeep.md](docs/upkeep.md) |
| `pnpm weekly --out <dir>` | Collect and tag the links for the weekly pull request |
| `pnpm links <command>` | Archive records for external links, with `scan`, `cdx`, `save`, `check`, `daily` and `weekly`, see [scripts/links/index.ts](scripts/links/index.ts) |
| `pnpm liveness --audit` | Check every listed project and video, `--apply` retires the dead ones, see [docs/upkeep.md](docs/upkeep.md#the-listing-audit) |
| `pnpm credits [path...]` | Recompute `credits.yaml` for every page or the ones named, `--since <sha>` for pages touched after a commit, `--dry-run` prints the diff |
| `pnpm live:snapshot` | Refresh `src/live/snapshot.json`, the fallback for the build-time live figures |
| `pnpm rpc:archive` | Probe every listed RPC endpoint for archive state |
| `pnpm attachments` | Draw the first page of every PDF under `public/` |
| `pnpm jsonld:check` | Check the JSON-LD of a finished build |
| `pnpm lookbook` | Take the lookbook's screenshots from the dev server |
| `pnpm landing:placeholder` | Render the statue placeholder SVG and stills into `src/assets/landing/statue/` (stops need `dist/`), then build again |
| `pnpm landing:poses <file.json>` | Apply camera poses copied from the landing's `?tune` tool |

</details>

## Environment Variables

None are needed to run the site.

| Variable | What It Does |
| --- | --- |
| `NEOCLASSIC_LOCALES` | Languages to serve or build, such as `en,ja` |
| `NEOCLASSIC_FULL_BUILD` | `1` renders every page and keeps the image cache |
| `NEOCLASSIC_CACHE` | `off` builds without any cache, `clear` empties it for one build |
| `NEOCLASSIC_LIVE_OFFLINE` | `1` takes the live figures from the committed snapshot |
| `NEOCLASSIC_REMOTE_IMAGES` | `off` keeps a build from fetching remote images |
| `NEOCLASSIC_RENDER_WORKERS` | Worker threads that render pages, 1 by default |
| `NEOCLASSIC_CONTENT` | Another content folder |
| `NEOCLASSIC_CACHE_DIR` | Another cache folder, so a test build doesn't share one with real builds |
| `NEOCLASSIC_TEST_DUMP` | `1` adds `/__test/entries.json` with every entry's data and rendered HTML |

`pnpm agent <job> --api` reads its model and key from the variables listed in [scripts/lib/llm.ts](scripts/lib/llm.ts).

## The Dev Server

`pnpm dev` (or `npm run dev`) is [scripts/dev.ts](scripts/dev.ts), which runs `astro dev` with a larger heap and starts it again if it still runs out of memory. It serves the English pages alone, since each language adds its pages to the start and to memory. `pnpm dev --locales en,ja` adds Japanese and `--locales all` serves every language, and `NEOCLASSIC_LOCALES` does the same. Other arguments go to `astro dev`, such as `--port 4400` or `--host`. With Nix, put `nix develop -c` in front. The last run's output is in `.cache/dev.log`, without colors.

A start renders only the pages whose text or code changed since the last one. Images on the dev server have no blur-up placeholder, which builds make.

### Reading the Log

A red `ERROR` badge is something to fix, a yellow `WARN` badge is something to look at, and a line with no badge is news. Requests show their status in green, cyan (redirects), yellow (4xx) or red (5xx), and their time turns yellow from 3 seconds. The ready banner ends with a count of the errors and warnings above it. The format is [src/integrations/dev-log.ts](src/integrations/dev-log.ts), and `astro build` keeps Astro's own. Through a pipe the colors go away unless `FORCE_COLOR=1` is set.

### Dev Pages and the Lookbook

The dev server has a section at `/__dev/`, which no build writes. It holds the knobs playground (`/__dev/knobs/`), the hero page (`/__dev/hero/`), the lookbook (`/__dev/lookbook/`), the OG images (`/__dev/og/`) and how far each language's translation has come (`/__dev/translations/`), with a menu across all of them ([src/components/dev/paths.ts](src/components/dev/paths.ts)). The old addresses `/__knobs/` and `/__hero/` redirect there with their query. The hero's frame keeps its address, `/__hero-frame/`.

The hero page shows one scene of the landing's story on one screen, picked from phones to ultrawides, where the statue can be dragged and sized and her poses copied as text.

The lookbook is one page of each kind of layout, its first screen on a laptop (1440x900), a tablet (820x1180) and a phone (390x844) in both themes. The page shows the theme the site is in, so the header's theme button switches the shots. `pnpm lookbook` takes them again from the dev server on port 4321, or the one `--base` names, into `.lookbook/latest/`, which git ignores. The pages and sizes are listed in [src/components/dev/lookbook.ts](src/components/dev/lookbook.ts).

The OG images page shows the image, title and description a link to each kind of page gets when it is shared, with the wide crop X makes and the square one WhatsApp makes. It fetches the pages from the dev server and reads their tags, so there is nothing to take again. The pages are listed in [src/components/dev/og.ts](src/components/dev/og.ts).

## Testing

```sh
pnpm check:static   # Biome, astro check and tsc
pnpm test:unit      # Vitest
pnpm exec playwright install chromium   # once, for the smoke tests
pnpm test           # Playwright
```

The smoke suite is one file, [tests/smoke.spec.ts](tests/smoke.spec.ts). It has one test for each major route, which opens the page on a laptop and checks that it fits a phone, then tries each language, search with and without JavaScript, the theme button, a video, the feeds and other files, a missing page and a sample of the old addresses. It names no heading, label, count or article, so an edit to the text or the look can't break it. Keep it that way when you add to it.

The unit tests cover the scripts that fetch and write data, with every source mocked, and the checks on content and translations. They read [tests/fixtures/content](tests/fixtures/content) through `NEOCLASSIC_CONTENT`. A new test should cover something that would break the site or its data.

`NEOCLASSIC_LOCALES=en,he,ja` builds only those languages, and `PLAYWRIGHT_SERVE_ONLY=1` tests the `dist/` that is there. GitHub does not run the smoke tests, since only Netlify builds the site, so run them here before a change to the layout or the build.

### Playwright on Nix

Playwright reads its browsers from `PLAYWRIGHT_BROWSERS_PATH`. On Nix they come from the `playwright-driver.browsers` attribute in nixpkgs. Each Playwright release expects exact browser builds, so `@playwright/test` in [package.json](package.json) has to be the same version as `playwright-driver`. When nixpkgs moves to a new Playwright, bump `@playwright/test` to match.

```sh
nix eval --raw nixpkgs#playwright-driver.version   # the version to match
pnpm test:nix    # pnpm test with the browsers from nixpkgs
pnpm check:nix   # check:static, test:unit, then test:nix
```

## Hosting

[netlify.toml](netlify.toml) builds with `pnpm build` and publishes `dist/`. Every build appends the cache rules and the security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`) to `dist/_headers`, and every non-production build (deploy previews, branch deploys) appends `X-Robots-Tag: noindex`, see [src/integrations/netlify-headers.ts](src/integrations/netlify-headers.ts). The local build plugin in [netlify/plugins/astro-cache](netlify/plugins/astro-cache) keeps `node_modules/.astro` between builds.

<details>
<summary>Live figures and functions</summary>

Live figures come from two functions in [netlify/functions](netlify/functions). `live-refresh` runs every hour on the production deploy, reads the public sources through the readers in [src/live/readers](src/live/readers), gathered by [src/live/sources.ts](src/live/sources.ts), and stores one document in the `live` Blobs store. `live` answers `/live.json` from that store with CDN cache headers, and collects on the spot when the store is empty or more than 90 minutes old, so deploy previews show figures too (only production writes).

Each build fetches the same sources once for the snapshot in the page HTML and falls back to [src/live/snapshot.json](src/live/snapshot.json) for any figure it cannot get. `NEOCLASSIC_LIVE_OFFLINE=1` skips that fetch.

| Function | What It Does |
| --- | --- |
| `live-history` | Answers `/live-history.json` with the past values of a figure |
| `search` | Answers `/search/?q=` without JavaScript |
| `export` | Gives the daily batch a day of traffic, behind a shared secret |
| `deploy-succeeded` | Submits changed pages to IndexNow after a deploy |

The Edge Functions are in [netlify/edge-functions](netlify/edge-functions). `markdown` serves a page's Markdown to clients that ask for it. `not-found-log` runs on page requests and records each 404 hit into the `not-found` Blobs store, in the format `export` counts ([src/traffic/not-found.ts](src/traffic/not-found.ts)), for the batch's traffic files and the weekly link pass.

</details>

The ethereumclassic Netlify team is on Netlify's [open source plan](https://www.netlify.com/legal/open-source-policy/). It asks for an open source license, a top-level [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and a "This site is powered by Netlify" link on the main page, which the footer in [src/components/layout/Footer.tsx](src/components/layout/Footer.tsx) carries on every page and the smoke test checks.

## License and Credits

[LICENSE](LICENSE) was carried over from the old site and holds two texts, the MIT License and CC0 1.0 Universal.

The logo is rebuilt from the [Ethereum Classic Media Kit](https://github.com/ethereumclassic/Media_Kit), and the statue is cut from SR_STUDIO's Lady Justice with Scales and Sword. Both sources are under CC BY 4.0. The fonts are under the SIL Open Font License 1.1. The site's legal page ([source](src/pages/%5B...locale%5D/legal.astro)) has the full credits.

