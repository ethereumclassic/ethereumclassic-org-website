# Upkeep

Live figures never touch git. Everything else that changes by itself is in this table. A change that is not in it is a pull request made by a person.

| Step | When | What It Changes | Where |
| --- | --- | --- | --- |
| `calls` | Daily | Community call pages, from the calls repo | `content/wiki/events/`, only folders marked managed |
| `feeds` | Daily | Releases and videos from trusted sources | `content/news/`, `content/videos/` |
| `releases` | Daily | The newest release of each client | `data.yaml` |
| `metrics` | Daily | The day's chain figures | `content/data/` |
| `charts` | Daily | The ended days of every chart's history | `content/data/` |
| `traffic` | Daily | Page views and missing addresses, for up to 30 missed days | `content/data/` |
| `archive` | Daily | Links that died or came back, from the link check | `content/data/` |
| `credits` | Daily | Who worked on a page, after a merge | `credits.yaml` |
| `news` | Weekly | Links from sources nobody vouches for, such as Medium | `content/news/` |
| `tag-news` | Weekly | Summaries and entity ids for news, and items to hide, but never an item from a trusted source | `content/news/`, `content/feeds/hidden/` |
| `links` | Weekly | Links that moved or rotted | `content/` |

Three workflows do this, [links.yml](../.github/workflows/links.yml), [batch.yml](../.github/workflows/batch.yml) and [weekly.yml](../.github/workflows/weekly.yml). Their schedules do nothing until the repository variable `UPKEEP_ENABLED` is `true`, and setting it to anything else stops all three. Each can be run by hand without it.

## The Daily Batch

`pnpm batch` runs every daily step. The workflow pushes the result to `main` as one commit and nobody approves it, so a build follows once a day. A source that fails is reported and the others still land, and then the run ends red with the names in its summary.

One job collects and another publishes. The one that collects runs packages and reads other sites, and holds no key that can push. The one that publishes installs nothing. It reads the list in [paths.ts](../scripts/batch/paths.ts) from `main` and refuses a patch that touches anything else, and that list is the only limit on the key ([The Daily Push](repo-config.md#the-daily-push)).

## The Weekly Pull Request

`pnpm weekly` collects what a person has to read, and the workflow opens one pull request with it. Merging it publishes the new links. To turn one down, set its `status` to `pending` there, since a deleted one comes back the week after. While the pull request is open, no new one is made.

A model writes the tags and summaries and works the links, 30 of each at most, in at most 40 calls a run with retries counted. No other job calls a model. It reads text from strangers, so its job can't write to the repo, and every change passes the same check as a [model job](#model-jobs) run by hand.

Retiring dead projects is not in it, since [that audit](#the-listing-audit) needs a second network.

## The Listing Audit

`pnpm liveness --audit` opens the site of every listed project and video, and a person runs it every month or two. Some sites block the network the audit runs on, so anything that looks dead is asked again from a server somewhere else. `NEOCLASSIC_PROBE_HOST` names that server (`user@host`) and `NEOCLASSIC_PROBE_KEY` its key file.

Read what it prints, then `pnpm liveness --apply --skip <id,id>` retires the rest. A project with a shutdown notice is retired at once. A dead one is retired after 60 days down, counted in [history.json](../scripts/liveness/history.json) or in the Wayback Machine, and stays listed until then. Commit that file with the pages.

## Live Figures

`live-refresh` runs every hour and writes to Netlify Blobs. Chain figures come from three public RPC providers drawn at random, and at least two have to agree, so the site never depends on one operator. When a source fails, the last good value stays up with its time and a stale flag. Each page also carries the build's snapshot for readers without JavaScript.

## Charts

Each chart reads a file in `content/data/history/`, and its newest days from the live store. The trend lines on the home and stats pages read only the files, so the `charts` step adds each ended day to them.

- Gas, fees, block size and active addresses come from Blockscout. A day goes in only when Blockscout counted as many blocks as the chain has, and a day left out is tried again for 30 days.
- `height` is each day's last block, found by its time over RPC.
- Every other file takes the day's row from the live store.

A series with no new day for over three days turns the run red.

## Feeds and Community Calls

A source marked trusted is read by the daily batch, and any other by the weekly job. A file in `content/feeds/hidden/` hides an item. Release items never carry the release notes.

Community calls come from [ethereumclassic/community-calls](https://github.com/ethereumclassic/community-calls), so corrections go there. A speaker with no matching person page is reported, and no page is made.

## External Links

Every external link has a record in `content/data/archive/`. Content keeps the address its author wrote, and the build swaps in the Wayback capture when the record says `dead` or `rotted`. A link that comes back to life switches back on its own.

- The link check reads the links off the live site once a day, from the English pages that changed.
- A link is `dead` after failing on three separate days. A bot wall makes it `blocked`, and it keeps its original link.
- `rotted` means the address answers with something else. Only a person or an agent sets it, since an honest redesign looks the same to a script.
- Captures are chosen by the date the link was cited. The newest capture of a dead domain is often a parking page.
- A `pinned` capture was chosen by a review, and the automatic jobs leave it alone. A dead link with a pin stays dead when its address answers again, since parked and sold domains answer too. Take the pin off to bring it back.

## Model Jobs

The build never calls a model. Each job is a prepare script, a brief and a check, and any agent or person can work it from a checkout, see [agents/](../agents/README.md).

## Traffic

Figures come from Netlify Analytics, which needs no script or cookie. The `export` function reads them behind a shared secret, so the Netlify token never leaves Netlify. Netlify does not document those endpoints, so they can break without notice.
