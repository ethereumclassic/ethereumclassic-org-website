---
title: Geth Classic Released
summary: On 2026-07-04 Geth Classic v1.17.3-etc.1 came out as the first stable release of a new ETC client built as a minimal proof-of-work fork of upstream go-ethereum.
aliases: [Geth Classic v1.17.3-etc.1]
status: draft
kind: development
chain: etc
date: 2026-07-04
time: 22:35
caption: A new ETC client forked from upstream go-ethereum.
sources:
  - {url: https://github.com/go-ethereum-classic/go-ethereum-classic/releases/tag/v1.17.3-etc.1, title: v1.17.3-etc.1, date: 2026-07-04}
  - {url: https://github.com/go-ethereum-classic/go-ethereum-classic/releases, title: go-ethereum-classic releases}
  - {url: https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md, title: "Community Call 55: Geth Classic", date: 2026-06-26}
seeAlso: [geth-classic, diego-ll, core-geth, community-call-55, besu-drops-etc, bootnode-attack]
---

[[geth-classic]] v1.17.3-etc.1 was published on 2026-07-04 at 22:35 UTC, the project's first release not marked as a pre-release. A v1.16.8-etc.1 pre-release had come out on 2026-03-31, and v1.17.4-etc.1 followed on 2026-08-02 ([releases](https://github.com/go-ethereum-classic/go-ethereum-classic/releases)).

[[diego-ll]] presented the client on [[community-call-55]] on 2026-06-26. He described it as a fresh fork of upstream go-ethereum with "around nine" commits on top of a chosen release, re-adding proof of work and ETC specifics such as the monetary policy and hard-fork activation blocks, with [[core-geth]] as the source of truth. The proof-of-work code go-ethereum deleted after the Merge had to be revived to compile against the modern architecture. He said core-geth could be sunset in favour of Geth Classic over time, but that he would keep maintaining core-geth and would not force anyone to migrate. A one-way core-geth to Geth Classic database migration was being tested ([Community Call 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md)).
