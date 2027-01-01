---
title: Magneto
summary: The 2021 ETC upgrade that brought in Ethereum's Berlin changes, typed transactions and access lists among them, at block 13,189,133.
status: draft
chain: etc
block: 13189133
date: 2021-07-24
ecips: [ecip-1103]
symbol: lucide/magnet
caption: The Berlin changes, typed transactions.
adopts: [berlin]
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1103, title: "ECIP-1103: Magneto EVM and Protocol Upgrades"}
  - https://medium.com/@stevan.blog/ethereum-classic-magneto-upgrade-announcement-aa48d9606b71
  - {url: https://etc.blockscout.com/block/13189133, title: ETC block 13189133 on Blockscout}
  - {url: https://ethereum.org/history#berlin, title: "ethereum.org history, Berlin"}
---

Magneto brought the features of Ethereum's Berlin upgrade to Ethereum Classic, for maximum compatibility between the two networks.

Magneto activated at block 13,189,133, mined 2021-07-24 00:00 UTC. [[ecip-1103]] lists four EIPs from Berlin. EIP-2565 lowers the cost of the ModExp precompile. EIP-2929 raises the gas cost of the first access to an address or storage slot in a transaction. EIP-2718 adds the typed transaction envelope and EIP-2930 adds optional access lists. The Mordor testnet activated it at block 3,985,893 and Kotti at block 4,368,634, both in June 2021.
