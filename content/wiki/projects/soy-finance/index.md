---
title: Soy Finance
summary: An automated market maker DEX from the Callisto Network ecosystem, deployed on ETC with its own factory, router and ERC223 wrapped ETC (WETC).
status: draft
categories: [exchange, dapp]
links:
  - {kind: homepage, url: https://soy.finance, label: SoyFinance}
  - {kind: docs, url: https://soy-finance.gitbook.io/soy-finance/}
  - {kind: github, url: https://github.com/SoyFinance/}
  - {kind: x, url: https://twitter.com/Soy_Finance}
  - {kind: telegram, url: https://t.me/Soy_Finance}
  - {kind: repo, url: https://github.com/SoyFinance/smart-contracts, label: Smart contracts}
  - {kind: explorer, url: https://etc.blockscout.com/address/0x8c5Bba04B2f5CCCe0f8F951D2DE9616BE190070D, label: Router on Blockscout}
trust:
  audits: [https://soy-finance.gitbook.io/soy-finance/soy-products/safety-on-yields/soy-finance-security-audit]
  verifiedContracts: ["0x8c5Bba04B2f5CCCe0f8F951D2DE9616BE190070D"]
  openSource:
    repo: https://github.com/SoyFinance/smart-contracts
lifecycle:
  status: retired
added: 2022-09-12
exchange:
  kinds: [trust-minimizing]
dapp:
  kinds: [finance]
  contracts:
    - address: "0x23675f1Ac7cce101Aff647B96d7201EfCf66E4b0"
      label: SoyFinanceFactory
    - address: "0x8c5Bba04B2f5CCCe0f8F951D2DE9616BE190070D"
      label: SoyFinanceRouter
    - address: "0x35e9A89e43e45904684325970B2E2d258463e072"
      label: WETC (ERC223)
  chains: [Ethereum Classic, Callisto, BNB Smart Chain, BitTorrent Chain]
sources:
  - {url: https://github.com/SoyFinance/smart-contracts, title: SoyFinance smart-contracts}
  - {url: https://etc.blockscout.com/address/0x8c5Bba04B2f5CCCe0f8F951D2DE9616BE190070D, title: SoyFinanceRouter on ETC Blockscout}
---

Soy Finance started on Callisto Network, where it ran the SOY token, farming and IDO contracts, and later deployed its swap contracts on ETC, BNB Smart Chain and BitTorrent Chain ([smart-contracts README](https://github.com/SoyFinance/smart-contracts)). The ETC deployment consists of a SoyFinanceFactory, a SoyFinanceRouter, a Multicall2 contract and WETC, an ERC223 wrapper for ETC. The router source is verified on [ETC Blockscout](https://etc.blockscout.com/address/0x8c5Bba04B2f5CCCe0f8F951D2DE9616BE190070D).

The soy.finance site and its documentation are gone.
