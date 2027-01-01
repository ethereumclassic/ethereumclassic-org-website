---
title: HebeSwap Oracle
summary: A whitelisted price oracle on ETC from HebeBlock, with price contracts on mainnet and Mordor and Solidity reference code on GitHub.
status: draft
categories: [dapp]
links:
  - {kind: app, url: https://oracle.hebeswap.com}
  - {kind: repo, url: https://github.com/HebePlatform/Oracle}
  - {kind: x, url: https://x.com/EtcHebeBlock}
  - {kind: telegram, url: https://t.me/hebeOffice}
  - {kind: discord, url: https://discord.com/invite/HFBUJ3AKFT}
  - {kind: blog, url: https://medium.com/@hebeblock}
  - {kind: homepage, url: https://app.hebeswap.com/}
trust:
  openSource:
    repo: https://github.com/HebePlatform/Oracle
  verifiedContracts: ["0x148A40DDb8cb3edd76319E81Be3fE6C072853b2a"]
added: 2023-10-26
dapp:
  kinds: [finance]
sources:
  - {url: https://github.com/HebePlatform/Oracle, title: HebePlatform/Oracle}
  - {url: https://hebeblock.com, title: Liveness probe of hebeblock.com, date: 2026-10-29}
  - {url: https://oracle.hebeswap.com, title: HebeSwap Oracle, date: 2026-10-29}
seeAlso: [hebeblock, hebe-swap]
---

HebeSwap Oracle is a middleware that integrates off-chain data into the Ethereum Classic (ETC) blockchain, enhancing smart contract capabilities. It provides a bridge between external data sources and smart contracts, enabling real-time data utilization.

Listed by [HebeBlock](https://hebeswap.com/).

The [Oracle repo](https://github.com/HebePlatform/Oracle) holds Solidity contracts in a standard reference price feed style. Its README lists the mainnet price contract 0x148A40DDb8cb3edd76319E81Be3fE6C072853b2a, a multisig that records price updates, and a price contract on [[mordor]] at 0x52f5E2987f9d480a2A54722c8848a3BA036F7D53. Access is by whitelist application, and a demo NFT contract shows a mint price set in US dollars through the oracle.
