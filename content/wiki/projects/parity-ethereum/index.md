---
title: Parity Ethereum
summary: Rust client from Parity Technologies, later OpenEthereum, that ran Ethereum Classic nodes from 2016 until its developers removed ETC in 2020.
aliases: [OpenEthereum, Parity client]
status: draft
categories: [client]
links:
  - {kind: repo, url: https://github.com/openethereum/parity-ethereum}
  - {kind: repo, url: https://github.com/openethereum/openethereum, label: OpenEthereum}
lifecycle:
  status: retired
  since: 2020-11-03
trust:
  openSource:
    repo: https://github.com/openethereum/openethereum
    license: GPL-3.0
client:
  language: Rust
  license: GPL-3.0
sources:
  - {url: https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md, title: Parity 1.2 changelog, date: 2016-07-31}
  - {url: https://ethereumclassic.org/blog/2016-12-16-parity, title: How To EASILY Set Up An AMAZING Ethereum Classic Node, date: 2016-12-16}
  - {url: https://github.com/openethereum/parity-ethereum/releases/tag/v2.7.2, title: Parity Ethereum v2.7.2, date: 2020-02-06}
  - {url: https://github.com/openethereum/parity-ethereum/pull/11821, title: Remove Ethereum Classic, date: 2020-07-15}
  - {url: https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project, title: "OpenEthereum Supported 50% of Ethereum Classic Nodes. Now It's Leaving the Project", date: 2020-07-20}
  - {url: https://github.com/openethereum/openethereum/releases/tag/v3.1.0, title: OpenEthereum v3.1.0, date: 2020-11-03}
  - {url: https://github.com/openethereum/openethereum, title: openethereum/openethereum (archived)}
seeAlso: [parity-technologies, classic-clients, openethereum-drops-etc, core-geth, multi-geth]
---

Parity Ethereum supported Ethereum Classic eleven days after the [[dao-fork]]. Ethcore, later [[parity-technologies]], released Parity 1.2.3 on 2016-07-31 as a patch that "addresses network stability issues for both Ethereum HF and Ethereum classic chains" ([changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)). Running an ETC node took one command, `parity --chain classic`, and about seven gigabytes of disk in December 2016 ([ETC blog](https://ethereumclassic.org/blog/2016-12-16-parity)).

The project was renamed OpenEthereum in 2020. In July that year CoinDesk counted it on 294 of 615 known ETC nodes, more than any other client ([CoinDesk](https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project)). Its developers had merged a pull request to remove Ethereum Classic four days earlier, on 2020-07-16 ([GitHub](https://github.com/openethereum/parity-ethereum/pull/11821)), and v3.1.0 shipped without it on 2020-11-03 ([GitHub](https://github.com/openethereum/openethereum/releases/tag/v3.1.0)). The story is in [[openethereum-drops-etc]].

OpenEthereum's last release was v3.3.5 on 2022-04-05, and its repository is archived and marked deprecated ([GitHub](https://github.com/openethereum/openethereum)). No version of it can follow Ethereum Classic today. The [[clients]] page lists the clients that do.
