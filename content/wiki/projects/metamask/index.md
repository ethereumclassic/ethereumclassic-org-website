---
title: MetaMask
summary: A self-custodial browser extension and mobile wallet that holds ETC and ETC tokens once Ethereum Classic is added as a custom network with chain ID 61.
status: draft
categories: [wallet]
links:
  - {kind: homepage, url: https://metamask.com/}
  - {kind: repo, url: https://github.com/MetaMask/metamask-extension}
  - {kind: docs, url: https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/, label: Add a custom network}
platforms: [browser-extension, ios, android]
wallet:
  kinds: [browser-extension, software]
  custody: self
sources:
  - {url: https://metamask.com/, title: MetaMask}
  - {url: https://ethereumclassic.org/blog/2022-12-21-using-ethereum-classic-with-metamask/, title: Using Ethereum Classic With MetaMask, date: 2022-12-21}
  - {url: https://ethereumclassic.org/blog/2023-07-12-list-of-wallets-that-support-ethereum-classic/, title: List of Wallets that Support Ethereum Classic, date: 2023-07-12}
  - {url: https://chainlist.org/chain/61, title: Ethereum Classic on ChainList}
  - {url: https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/, title: How to add a custom network RPC}
---

MetaMask started as a browser extension and later added iOS and Android apps ([wallet list](https://ethereumclassic.org/blog/2023-07-12-list-of-wallets-that-support-ethereum-classic/)). It does not ship Ethereum Classic as a default network. Users add it by hand under "Add a custom network" or through ChainList, with chain ID 61 and the symbol ETC ([MetaMask support](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/), [ChainList](https://chainlist.org/chain/61)). The 2022-12-21 guide on this site walks through the form, including an RPC URL and the Blockscout explorer ([guide](https://ethereumclassic.org/blog/2022-12-21-using-ethereum-classic-with-metamask/)). Once added, the wallet holds ETC, ERC-20 tokens on ETC and NFTs on ETC. Custom networks are not synced between the extension and the mobile app, so each install needs the network added separately.

Use the [current ETC network settings](/using-metamask-with-etc/) and check the chain ID before approving a connection. If a balance looks wrong, compare the selected network and account address with the same address on [ETC Blockscout](https://etc.blockscout.com).
