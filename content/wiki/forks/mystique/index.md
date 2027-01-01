---
title: Mystique
summary: The 2022 ETC upgrade that brought in two London EIPs, smaller gas refunds and the 0xEF code rule, and left out EIP-1559.
status: draft
chain: etc
block: 14525000
date: 2022-02-12
ecips: [ecip-1104]
symbol: lucide/venetian-mask
caption: The London changes, without EIP-1559.
adopts: [london]
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1104, title: "ECIP-1104: Mystique EVM and Protocol Upgrades"}
  - {url: https://etc.blockscout.com/block/14525000, title: ETC block 14525000 on Blockscout}
  - {url: https://ethereumclassic.org/blog/2022-02-13-mystique-hard-fork-success/, title: Mystique Hard Fork Successful!}
---

Mystique brought features of Ethereum's London upgrade to Ethereum Classic, to stay compatible with Ethereum.

The announcement: [Mystique Hard Fork Successful!](/blog/2022-02-13-mystique-hard-fork-success/).

Mystique activated at block 14,525,000, mined 2022-02-12 18:15 UTC. [[ecip-1104]] includes EIP-3529, which removes the SELFDESTRUCT gas refund and lowers SSTORE refunds, and EIP-3541, which rejects new contract code that starts with the 0xEF byte. It excludes EIP-1559 and EIP-3198, citing the [[ecip-1017]] monetary policy, and the EIP-3554 bomb delay. The testnets went first, Mordor at block 5,520,000 and Kotti at block 5,578,000, both in January 2022.
