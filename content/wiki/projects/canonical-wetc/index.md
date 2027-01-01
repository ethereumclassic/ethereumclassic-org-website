---
title: Canonical WETC
summary: The shared wrapped ETC contract, a fork of Gnosis canonical WETH deployed in May 2022 that swaps ETC 1:1 for the WETC ERC-20 token.
status: draft
categories: [bridge]
links:
  - {kind: app, url: https://v3.etcswap.org/#/swap?chain=classic&inputCurrency=ETC&outputCurrency=0x1953cab0E5bFa6D4a9BaD6E05fD46C1CC6527a5a}
  - {kind: blog, url: https://medium.com/@ethereum-classic/the-canonical-wetc-initiative-on-ethereum-classic-02be2b8efc9a}
  - {kind: docs, url: https://wrappedether.org}
  - {kind: repo, url: https://github.com/wrappedether/canonical-wetc}
  - {kind: x, url: https://x.com/EthClassicDAO}
  - {kind: explorer, url: https://etc.blockscout.com/address/0x1953cab0E5bFa6D4a9BaD6E05fD46C1CC6527a5a?tab=contract, label: Verified source}
trust:
  audits: [https://github.com/gnosis/canonical-weth]
  verifiedContracts: ["0x1953cab0E5bFa6D4a9BaD6E05fD46C1CC6527a5a"]
  openSource:
    repo: https://github.com/wrappedether/canonical-wetc
    license: GPL-3.0
added: 2022-05-06
sources:
  - {url: https://wrappedether.org, title: Canonical WETC}
  - {url: https://github.com/wrappedether/canonical-wetc, title: wrappedether/canonical-wetc}
  - {url: https://etc.blockscout.com/tx/0x9bb5a4821e6685a6f33e7464cf16b149f69c75c8ba8dde4c1dc134c095e2259e, title: WETC deployment transaction}
  - {url: https://etc.blockscout.com/token/0x1953cab0E5bFa6D4a9BaD6E05fD46C1CC6527a5a, title: Wrapped ETC (WETC) on Blockscout, date: 2026-10-28}
seeAlso: [etcswap]
---

Canonical WETC lets a holder deposit ETC into a contract and receive the same amount of WETC, an ERC-20 token, and redeem it the other way at any time. ETC itself predates ERC-20, so apps such as [[etcswap]] use WETC where they need a token. The contract is a fork of Gnosis's canonical WETH and is licensed GPL-3.0.

It was deployed to mainnet at `0x1953cab0E5bFa6D4a9BaD6E05fD46C1CC6527a5a` on 2022-05-06, block 15074251, and the same address is used on the Mordor and Kotti testnets. The wrappedether.org site credits ethereumclassic.com. On 2026-10-28 Blockscout showed about 120,000 holders.
