---
title: MyEtherWallet
summary: A client-side web wallet dating from Ethereum's 2015 launch. The current version no longer supports ETC.
status: draft
categories: [wallet]
lifecycle:
  status: retired
  since: 2026-12-31
links:
  - {kind: homepage, url: https://www.myetherwallet.com}
  - {kind: repo, url: https://github.com/MyEtherWallet/MyEtherWallet}
platforms: [web]
trust:
  openSource:
    repo: https://github.com/MyEtherWallet/MyEtherWallet
    license: MIT
wallet:
  kinds: [web]
  custody: self
sources:
  - {url: https://ethereumclassic.org/blog/2023-05-23-using-ethereum-classic-with-myetherwallet/, title: Using Ethereum Classic With MyEtherWallet, date: 2023-05-23}
  - {url: https://ethereumclassic.org/blog/2023-07-12-list-of-wallets-that-support-ethereum-classic/, title: List of Wallets that Support Ethereum Classic, date: 2023-07-12}
  - {url: https://github.com/MyEtherWallet/MyEtherWallet, title: MyEtherWallet on GitHub}
  - {url: https://github.com/MyEtherWallet/MyEtherWallet/blob/v6.9.29/src/utils/networks/types/ETC.js, title: "ETC in MyEtherWallet v6.9.29", date: 2026-12-01}
  - {url: https://github.com/MyEtherWallet/MyEtherWallet/blob/v6.9.29/src/modules/access-wallet/software/components/AccessWalletMnemonic.vue, title: "Default address path in MyEtherWallet v6.9.29", date: 2026-12-01}
  - {url: https://github.com/enkryptcom/enKrypt/blob/main/packages/extension/src/providers/ethereum/networks/etc.ts, title: "ETC and its address path in Enkrypt, read on 2026-12-31", date: 2026-12-31}
  - {url: https://mew-api-prod.ethvm.dev/v1/chains/with-prices, title: "Network list of MyEtherWallet version 7, read on 2026-12-31", date: 2026-12-31}
  - {url: https://blog.enkrypt.com/how-to-manage-ethereum-classic-etc-in-enkrypt/, title: How to Manage Ethereum Classic (ETC) in Enkrypt, date: 2025-07-11}
---

MyEtherWallet (MEW) launched alongside Ethereum in 2015, a website that builds and sends transactions while users keep their own keys ([guide](https://ethereumclassic.org/blog/2023-05-23-using-ethereum-classic-with-myetherwallet/)). Its current version has no Ethereum Classic. The network list did not have it when we checked on 2026-12-31.

ETC still held there can be sent out from the old [version 6](https://v6.myetherwallet.com/). MEW's browser extension, [[enkrypt]], has ETC built in. Send the ETC to a new Enkrypt address, because importing the recovery phrase does not bring it across. The two wallets work out different ETC addresses from the same phrase by default.
