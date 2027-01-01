---
title: Spiral EVM and Protocol Upgrades
summary: The Meta ECIP for the Spiral hard fork, which brought Shanghai EVM changes such as PUSH0 to ETC at block 19,250,000 on 2024-02-05.
aliases: [ECIP-1109]
status: draft
number: 1109
ecipStatus: Final
ecipType: Meta
created: 2023-05-10
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1109
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1109, title: "ECIP-1109: Spiral EVM and Protocol Upgrades"}
  - {url: https://github.com/ethereumclassic/ECIPs/discussions/511, title: ECIP-1109 discussion}
  - {url: https://ethereumclassic.org/blog/2024-01-16-announcement-upgrade-your-nodes-for-the-ethereum-classic-spiral-upgrade-on-block-19250000, title: "Upgrade Your Nodes for the Ethereum Classic Spiral Hard Fork on Block 19,250,000", date: 2024-01-16}
  - {url: https://ethereumclassic.org/blog/2024-02-23-spiral-upgrade-retrospective-success, title: "Spiral Upgrade Retrospective: Success", date: 2024-02-23}
  - {url: https://github.com/etclabscore/core-geth/releases/tag/v1.12.17, title: Core-Geth v1.12.17}
seeAlso: [spiral, shanghai, ecip-1110]
---

Christos Ziogas, [[diego-ll]] and [[meowsbits]] of the [[etc-cooperative]] created ECIP-1109 on 2023-05-10. It adopts four EIPs from Ethereum's [[shanghai]] upgrade. These are EIP-3651 (warm COINBASE), EIP-3855 (the PUSH0 opcode), EIP-3860 (a size limit and gas meter for initcode) and EIP-6049 (a deprecation notice for SELFDESTRUCT).

It leaves out EIP-4399 (PREVRANDAO) and EIP-4895 (beacon chain withdrawals), which depend on proof of stake. On ETC the 0x44 opcode keeps returning block difficulty.

Mordor activated the changes at block 9,957,000 in November 2023. Mainnet followed at block 19,250,000 on 2024-02-05 01:37 UTC, with [[core-geth]] v1.12.17 as the release that carried support. MESS was switched off at the same block under [[ecip-1110]]. The ECIP is Final.
