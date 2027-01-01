---
title: Geth and Parity Ship Builds for ETC
summary: On 2016-07-27 the ethereumproject fork of go-ethereum released Ethereum Classic 1.4.10 with the DAO code removed, and on 2016-07-31 Parity 1.2.3 fixed network stability on both chains.
status: draft
kind: development
chain: etc
date: 2016-07-27
time: 19:41
dateEnd: 2016-07-31
caption: Geth 1.4.10 for ETC ships, and Parity 1.2.3 follows.
sources:
  - {url: https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3, title: Ethereum Classic 1.4.10, date: 2016-07-27}
  - {url: https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md, title: Parity 1.2 changelog, date: 2016-07-31}
  - {url: https://github.com/openethereum/openethereum/releases/tag/v1.2.3, title: "v1.2.3: Merge pull request #1782 from ethcore/beta-staging", date: 2016-07-31}
  - {url: http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/, title: Ethereum Hard Fork Creates Competing Currencies as Support for Ethereum Classic Rises, date: 2016-07-24}
seeAlso: [parity-technologies, dao-fork, etc-project-launch, replay-attacks, foundation-backs-fork]
---

At 19:41 UTC on 2016-07-27 the ethereumproject fork of go-ethereum published Ethereum Classic 1.4.10, tag `6aaf5f3`, a "Geth 1.4.10 build that is exclusively for the Ethereum Classic network". It had "all the DAO code removed" and needed no extra flags. It kept off the fork chain by adding the first divergent hash to the BadHash map, and four volunteers ran its bootnodes. A Classic Mist wallet was to follow ([GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3)).

Ethcore ([[parity-technologies]]) had shipped the [[dao-fork]] on by default in Parity 1.2.2 on 2016-07-16 ([Parity changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)). CoinDesk reported on 2016-07-24 that Gavin Wood had said on Twitter that Ethcore was working on a version of Parity that would support Ethereum Classic ([CoinDesk](http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/)). Parity 1.2.3 followed on 2016-07-31 as a patch release that "addresses network stability issues for both Ethereum HF and Ethereum classic chains" and changed the tracing API ([Parity changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md), [GitHub](https://github.com/openethereum/openethereum/releases/tag/v1.2.3)).
