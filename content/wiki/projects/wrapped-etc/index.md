---
title: Wrapped ETC
summary: WETC, an ERC-20 token that holds ETC one to one, deployed on ETC mainnet on 2021-12-28 and used by ETC DEXs such as HebeSwap.
status: draft
categories: [bridge]
links:
  - {kind: explorer, url: https://blockscout.com/etc/mainnet/address/0x82A618305706B14e7bcf2592D4B9324A366b6dAd/read-contract, label: Wrapped ETC}
  - {kind: homepage, url: https://hebeswap.com/wetc.html}
  - {kind: x, url: https://x.com/EtcHebeBlock}
  - {kind: explorer, url: https://blockscout.com/etc/mainnet/address/0x82A618305706B14e7bcf2592D4B9324A366b6dAd/contracts, label: Verified source}
  - {kind: explorer, url: https://etc.blockscout.com/token/0x82A618305706B14e7bcf2592D4B9324A366b6dAd, label: WETC token}
trust:
  verifiedContracts: ["0x82A618305706B14e7bcf2592D4B9324A366b6dAd"]
added: 2021-12-28
sources:
  - {url: https://hebeswap.com/wetc.html, title: WETC on HebeSwap}
  - {url: https://etc.blockscout.com/api/v2/tokens/0x82A618305706B14e7bcf2592D4B9324A366b6dAd, title: WETC token on Blockscout, date: 2026-10-28}
  - {url: https://etc.blockscout.com/tx/0x9490ff220184808222cd38b57f5c68410cfc229b43a6a660a13434aa3375fc6b, title: WETC contract creation, date: 2021-12-28}
---

WETC is the wrapped version of ETC. Wrapped tokens, like WETC or Wrapped Bitcoin, are tokenized versions of cryptocurrencies that are pegged to the value of the original coin and can be unwrapped at any point.

Listed by [HebeBlock](https://hebeswap.com/).

The contract at 0x82A618305706B14e7bcf2592D4B9324A366b6dAd was created in block 14219818 on 2021-12-28 ([creation transaction](https://etc.blockscout.com/tx/0x9490ff220184808222cd38b57f5c68410cfc229b43a6a660a13434aa3375fc6b)). Its verified source follows the WETH9 pattern, where deposit mints WETC for ETC sent in and withdraw burns WETC and returns the ETC.
