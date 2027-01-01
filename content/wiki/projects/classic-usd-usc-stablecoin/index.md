---
title: Classic USD (USC) Stablecoin
summary: A US dollar stablecoin issued by Brale with EthereumClassic.com since 2024-05-09, backed by cash and short-dated US government debt and redeemable 1:1.
aliases: [USC, Classic USD]
status: draft
categories: [dapp]
iconBackground: light
links:
  - {kind: app, url: https://v3.etcswap.org/#/swap?chain=classic&inputCurrency=ETC&outputCurrency=0xDE093684c796204224BC081f937aa059D903c52a&exactAmount=1, label: Buy USC Stablecoin}
  - {kind: app, url: https://brale.xyz/stablecoins/USC, label: Mint USC Stablecoin}
  - {kind: blog, url: https://brale.xyz/blog/introducing-classic-usd}
  - {kind: x, url: https://x.com/Classic_USD}
  - {kind: explorer, url: https://etc.blockscout.com/token/0xDE093684c796204224BC081f937aa059D903c52a?tab=contract, label: Verified source}
trust:
  audits: [https://github.com/OpenZeppelin/openzeppelin-contracts/blob/master/audits/2023-10-v5.0.pdf]
  verifiedContracts: ["0xDE093684c796204224BC081f937aa059D903c52a"]
added: 2024-05-14
dapp:
  kinds: [finance]
  chains: [Ethereum Classic, Polygon]
  contracts:
    - address: "0xDE093684c796204224BC081f937aa059D903c52a"
      label: USC token (ERC1967 proxy)
sources:
  - {url: https://brale.xyz/blog/introducing-classic-usd, title: Introducing Classic USD, date: 2024-05-09}
  - {url: https://brale.xyz/stablecoins/USC, title: Classic USD (USC) at Brale}
  - {url: https://etc.blockscout.com/token/0xDE093684c796204224BC081f937aa059D903c52a, title: Classic USD (USC) on Blockscout, date: 2026-10-28}
seeAlso: [etcswap]
---

Classic USD (USC) is a fiat-backed stablecoin announced by Brale on 2024-05-09 as the first native fiat-backed stablecoin on Ethereum Classic. Brale, a US money transmitter, handles issuance, redemption and the reserves, which it describes as cash, cash equivalents and short-term US government bonds, with daily reserve reporting. Each USC is redeemable 1:1 for US dollars. EthereumClassic.com is the issuance partner, and shared program revenue is directed back to the ETC ecosystem.

On ETC the token lives at `0xDE093684c796204224BC081f937aa059D903c52a`, an upgradeable ERC1967 proxy. USC can be bought with ETC on [[etcswap]], traded through 1Konto, or minted and redeemed by US businesses with a [[brale|Brale]] account. Brale also issues USC on Polygon.
