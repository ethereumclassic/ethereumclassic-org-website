---
title: Multi-Geth
summary: Fork of go-ethereum for several networks that supported Ethereum Classic from 2018 to 2020 and was the starting point for Core-Geth.
aliases: [MultiGeth]
status: draft
categories: [client]
links:
  - {kind: repo, url: https://github.com/multi-geth/multi-geth}
lifecycle:
  status: retired
  since: 2020-07-31
trust:
  openSource:
    repo: https://github.com/multi-geth/multi-geth
    license: LGPL-3.0
client:
  language: Go
  license: LGPL-3.0
sources:
  - {url: https://github.com/multi-geth/multi-geth, title: MultiGeth README}
  - {url: https://www.reddit.com/r/EthereumClassic/comments/88y77k/multigeth_a_goethereum_client_with_support_of/, title: "multi-geth: A go-ethereum client with support of multiple Ethereum networks, including Ethereum Classic", date: 2018-04-02}
  - {url: https://github.com/multi-geth/multi-geth/releases/tag/v1.8.4, title: multi-geth v1.8.4, date: 2018-04-08}
  - {url: https://medium.com/etc-core/core-geth-a-distribution-of-go-ethereum-with-many-flavors-a80fc29ca17a, title: "Core-Geth, a distribution of go-ethereum with many flavors", date: 2020-03-05}
  - {url: https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project, title: "OpenEthereum Supported 50% of Ethereum Classic Nodes. Now It's Leaving the Project", date: 2020-07-20}
  - {url: https://github.com/multi-geth/multi-geth/releases/tag/v1.9.18, title: MultiGeth v1.9.18, date: 2020-07-31}
seeAlso: [core-geth-launch, multi-geth-etc, openethereum-drops-etc, godel-labs, wei-tang, parity-ethereum]
---

Multi-Geth describes itself as a "'swiss army knife' distribution of go-ethereum" that runs many Ethereum networks from one program ([README](https://github.com/multi-geth/multi-geth)). It came from the developers of another chain, who announced alpha support for Ethereum Classic on 2018-04-02 ([Reddit](https://www.reddit.com/r/EthereumClassic/comments/88y77k/multigeth_a_goethereum_client_with_support_of/)). Release v1.8.4 shipped it six days later ([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.8.4)). The README names Code Shelter, [[godel-labs]] and [[wei-tang]] as maintainers.

[[etc-core]] kept its own fork for a year and renamed it [[core-geth]] in March 2020, asking its users to move over ([ETC Core](https://medium.com/etc-core/core-geth-a-distribution-of-go-ethereum-with-many-flavors-a80fc29ca17a)). That July, CoinDesk still counted Multi-Geth on 131 of 615 ETC nodes ([CoinDesk](https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project)).

Multi-Geth removed Ethereum Classic in v1.9.18 on 2020-07-31. The release notes said ETC "broke its core principle" of immutability in the Phoenix upgrade and pointed to "excessive community toxicity" ([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.9.18)). The project's own last release was v1.9.21 on 2021-02-27.
