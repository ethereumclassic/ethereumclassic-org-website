---
title: Kotti Testnet
summary: A retired Clique proof-of-authority testnet for Ethereum Classic, launched in 2018 and dropped from Core-Geth in July 2023.
status: draft
chainId: 6
networkId: 6
testnet: true
lifecycle:
  status: retired
  since: 2023-07-07
  note: Core-Geth dropped Kotti support in v1.12.13.
sources:
  - https://chainlist.org/chain/6
  - {url: https://github.com/eth-classic/kotti, title: eth-classic/kotti}
  - https://raw.githubusercontent.com/ethereum-lists/chains/master/_data/chains/eip155-6.json
  - {url: https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch, title: Mordor Testnet Launch, date: 2019-10-04}
  - {url: https://github.com/etclabscore/core-geth/releases/tag/v1.12.13, title: Core-Geth v1.12.13, date: 2023-07-07}
  - {url: https://github.com/etclabscore/core-geth/pull/552, title: Drop Kotti support}
  - {url: https://github.com/etclabscore/core-geth/releases/tag/v1.12.4, title: Core-Geth v1.12.4, date: 2022-01-10}
---

Kotti launched in December 2018 as part of the Görli testnet initiative ([eth-classic/kotti](https://github.com/eth-classic/kotti)). It used Clique proof of authority and was described as the first cross-client PoA network with EVM support ([Mordor launch post](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Its coin was Kotti Ether (KOT).

ETC hard forks were activated on Kotti before mainnet alongside [[mordor]]. Core-Geth v1.12.4 set Mystique for block 5,578,000 on Kotti in January 2022 ([release notes](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4)).

Core-Geth v1.12.13 dropped Kotti support on 2023-07-07 ([release](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13), [PR 552](https://github.com/etclabscore/core-geth/pull/552)). The release notes point to v1.12.12, or to v1.12.13 with an imported Kotti genesis, for anyone still syncing it. The ethereum-lists chain registry marks chain 6 as deprecated with no RPC endpoints.
