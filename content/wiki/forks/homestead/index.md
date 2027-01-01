---
title: Homestead
summary: The 2016 upgrade, from before the chain split and so part of ETC history, that added DELEGATECALL and rejected high-s signatures.
status: draft
chain: etc
block: 1150000
date: 2016-03-14
symbol: lucide/house
caption: The first planned upgrade, with DELEGATECALL.
sources:
  - https://eips.ethereum.org/EIPS/eip-606
  - https://blog.ethereum.org/2016/02/29/homestead-release/
  - {url: https://ethereum.org/history#homestead, title: "ethereum.org history, Homestead"}
  - {url: https://eips.ethereum.org/EIPS/eip-2, title: "EIP-2: Homestead Hard-fork Changes"}
  - {url: https://eips.ethereum.org/EIPS/eip-7, title: "EIP-7: DELEGATECALL"}
  - {url: https://eips.ethereum.org/EIPS/eip-8, title: "EIP-8: devp2p Forward Compatibility"}
  - {url: https://etc.blockscout.com/block/1150000, title: ETC block 1150000 on Blockscout}
seeAlso: [frontier, dao-fork]
---

The Homestead fork looked to the future. It included several protocol changes and a networking change that gave Ethereum the ability to do further network upgrades.

Homestead activated at block 1,150,000, mined 2016-03-14 18:49 UTC, four months before the [[dao-fork]] split the chain. EIP-2 raised the gas cost of creating a contract from a transaction from 21,000 to 53,000, made signatures with an s value above half the curve order invalid, and changed the difficulty adjustment. EIP-7 added the DELEGATECALL opcode. EIP-8 made the devp2p networking layer accept messages from future protocol versions.
