# Tag News

Give each news link in the work list the entities it is about and a one-line summary, or propose hiding it when it is not about Ethereum Classic.

## Steps

1. Run `pnpm agent:prepare tag-news` (add `--limit 20`, `--since 2026-01-01` or `--ids <id>,<id>` to pick items). It writes `.agent/work/tag-news/work.md` and `entities.tsv` beside it.
2. Read `work.md`. Each item names its file, title, address, date, publisher, the entity names found in its title and the path of a hide file.
3. For each item, open the address when you can and read enough to know what it reports. When you cannot open it, work from the title and publisher.
4. Edit the item's YAML file as described below, or write its hide file.
5. Run `pnpm agent:check tag-news`. Fix what it reports, or run it with `--drop-failed` to put failing items back. Only files that pass are kept.

## What to Write

In `content/news/<id>.yaml` set two fields and change nothing else.

- `about`, a list of one to three entity ids from `entities.tsv`, the things the item is mainly about. A client release is about the client, a fork announcement about the fork, an exchange listing about the exchange. Leave the list out when nothing in the catalogue fits. Never invent an id.
- `summary`, one sentence of at most 200 characters saying what the item reports, in plain English. Write facts, not praise. No em dashes, no semicolons, no hype words. Do not repeat the title.

Keep the file's key order. `summary` goes after `date`, `about` after `publisher` (or after `language` when present), written inline.

```yaml
title: Core-Geth v1.12.20 released
url: https://github.com/etclabscore/core-geth/releases/tag/v1.12.20
date: 2024-07-10
summary: Core-Geth 1.12.20 adds the Spiral fork block for the Mordor testnet and fixes a peer handling bug.
status: published
publisher: GitHub
about: [core-geth, spiral]
tags: [development]
```

## Hiding an Item

Propose hiding an item only when it is clearly not about Ethereum Classic, for instance an Ethereum item from after the 2016-07-20 split that never mentions ETC, spam, or shilling. Ethereum items from before 2016-07-20 are shared history and stay. To hide one, write the hide path from the work list and leave the news file alone.

```yaml
item: 2023-04-12-some-item
reason: An Ethereum staking item with no Ethereum Classic content.
date: 2026-10-27
by: agent:tag-news
```

## Rules

- Change only `about` and `summary` in the news files, and create only the hide files the work list names. The check rejects anything else.
- Every id must exist in `entities.tsv` and be a project, person, org, fork, ECIP, concept, event or network.
- When unsure whether an entity fits, leave it out. An untagged item is fine, a wrong tag is not.
