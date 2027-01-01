---
title: Edge
summary: A self-custody mobile wallet for iOS and Android that supports ETC through its open-source Ethereum Classic plugin.
status: stub
categories: [wallet]
links:
  - {kind: homepage, url: https://edge.app/}
  - {kind: github, url: https://github.com/EdgeApp}
platforms: [ios, android]
trust:
  openSource:
    repo: https://github.com/EdgeApp/edge-currency-accountbased
wallet:
  kinds: [software]
  custody: self
sources:
  - {url: https://edge.app/, title: Edge}
  - {url: https://github.com/EdgeApp/edge-currency-accountbased/blob/master/src/ethereum/info/ethereumclassicInfo.ts, title: Edge Ethereum Classic plugin}
---

Edge is a self-custody wallet for iOS and Android. Keys are encrypted on the device, and an encrypted backup lets a user restore the wallet with a username and password instead of a seed phrase ([edge.app](https://edge.app/)). ETC support lives in the `ethereumclassic` plugin of Edge's open-source `edge-currency-accountbased` library, which uses chain ID 61 and Blockscout as its explorer ([plugin source](https://github.com/EdgeApp/edge-currency-accountbased/blob/master/src/ethereum/info/ethereumclassicInfo.ts)).
