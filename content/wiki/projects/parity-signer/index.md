---
title: Parity Signer
summary: An air-gapped phone wallet from Parity that signed ETC transactions by QR code until its 2022 rewrite. It is now Polkadot Vault, for Substrate chains only.
aliases: [Polkadot Vault]
status: stub
categories: [wallet]
lifecycle:
  status: retired
  since: 2022-04-19
  note: Version 5.0.1 dropped Ethereum Classic, and the app is now Polkadot Vault
links:
  - {kind: homepage, url: https://www.parity.io/signer/}
  - {kind: repo, url: https://github.com/novasamatech/parity-signer}
platforms: [ios, android]
trust:
  openSource:
    repo: https://github.com/novasamatech/parity-signer
    license: GPL-3.0
wallet:
  kinds: [hardware]
sources:
  - {url: https://github.com/novasamatech/parity-signer, title: Polkadot Vault repository}
  - {url: https://github.com/novasamatech/parity-signer/blob/v4.5.3-beta/src/constants/networkSpecs.ts, title: Parity Signer v4.5.3 network specs}
  - {url: https://github.com/novasamatech/parity-signer/blob/v5.0.1/README.md, title: Parity Signer v5.0.1 README}
  - {url: https://github.com/novasamatech/parity-signer/releases/tag/v5.0.1, title: Parity Signer v5.0.1 release, date: 2022-04-19}
---

Parity Signer turns a spare phone into offline cold storage, with transactions passed in and out by QR code ([repository](https://github.com/novasamatech/parity-signer)). The legacy React Native app listed Ethereum Classic (chain id 61) among its Ethereum networks in v4.5.3 ([network specs](https://github.com/novasamatech/parity-signer/blob/v4.5.3-beta/src/constants/networkSpecs.ts)). The rewrite released as v5.0.1 on 2022-04-19 covers Substrate-based networks only ([README](https://github.com/novasamatech/parity-signer/blob/v5.0.1/README.md)). The project is now called Polkadot Vault and is maintained by Novasama under GPL-3.0, so current versions do not hold ETC.
