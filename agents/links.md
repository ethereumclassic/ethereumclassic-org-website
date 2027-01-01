# Links

Work the external links the daily check found dead or rotted. For each one decide whether the target moved, whether a page that still answers has rotted into something else, or whether the alarm was false, and record a one-line reason.

## Steps

1. Run `pnpm agent:prepare links`. It writes `.agent/work/links/work.md`, one section per archive record with its status, its Wayback snapshot and every line in `content/` that cites it.
2. For each record, open the address, the snapshot and the citing lines. Compare what the page says now with what the citing sentence expects.
3. Make one of the changes below, or none.
4. Write the reasons to `.agent/out/links.md`, one line per record, for the pull request body.
5. Run `pnpm agent:check links` and fix what it reports, or run it with `--drop-failed`.

## Changes

- Moved. The same document lives at a new address (a redirect, a GitHub rename, the same title found by search). Replace the old address with the new one in every citing file and change nothing else in those files. Open the new address first and confirm it answers.
- Rotted. The address answers but now shows something else, such as a parked domain or a squatter. Set `status: rotted` and `since` to today in the archive record. The build then links the snapshot.
- Alive. The page is fine and the record is wrong. Set `status: alive` and `since` to today.
- Kept. A dead link with no new home stays dead. Its snapshot carries it, or, without a snapshot, the reason line says a replacement source is needed.

A record may also gain a `snapshot` and `snapshotAt` when you find a Wayback capture from near `citedAt`. It must be a `https://web.archive.org/web/` address of the same URL.

## Rules

- Never change `url`, `citedAt` or `origin` in a record, and never touch a record with `origin: manual`.
- A record with `pinned` had its capture chosen by a review that read it. Leave its `snapshot` alone, and do not add one where a pinned record has none.
- `blocked` and `unknown` belong to the daily check, do not set them.
- In citing files only the dead address may change, and only to one new address.
- Reasons are one line each, plain English, no em dashes or semicolons.
