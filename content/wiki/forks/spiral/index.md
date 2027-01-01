---
title: Spiral
summary: The 2024 ETC upgrade that brought in Shanghai's EVM changes, PUSH0 among them, at block 19,250,000. MESS switched off at the same block.
status: draft
chain: etc
block: 19250000
date: 2024-02-05
ecips: [ecip-1109]
symbol: tabler/spiral
caption: The Shanghai changes. MESS switches off.
adopts: [shanghai]
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1109, title: "ECIP-1109: Spiral EVM and Protocol Upgrades"}
  - {url: https://etc.blockscout.com/block/19250000, title: ETC block 19250000 on Blockscout}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1110, title: "ECIP-1110: Deactivate MESS"}
  - {url: https://ethereumclassic.org/blog/2024-01-16-announcement-upgrade-your-nodes-for-the-ethereum-classic-spiral-upgrade-on-block-19250000/, title: Upgrade Your Nodes for the Ethereum Classic Spiral Upgrade on Block 19250000}
seeAlso: [mess-off, ecip-1110, shanghai]
---

Spiral brought features of Ethereum's Shanghai upgrade to Ethereum Classic, to stay compatible with Ethereum.

The announcement: [Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/).

Spiral activated at block 19,250,000, mined 2024-02-05 01:37 UTC, after testing on Mordor from block 9,957,000. [[ecip-1109]] includes EIP-3651 (warm COINBASE), EIP-3855 (PUSH0), EIP-3860 (initcode limit and metering) and EIP-6049 (SELFDESTRUCT deprecation notice). It leaves out EIP-4399, so opcode 0x44 still returns block difficulty on ETC, and EIP-4895, since ETC has no validators. [[ecip-1110]] set the same block to turn off MESS, see [[mess-off]].
