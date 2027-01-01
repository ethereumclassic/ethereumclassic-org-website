---
title: Cancun
summary: Ethereum's 2024 upgrade adding blob transactions, transient storage and MCOPY. Draft ECIP-1121 lists three of its EIPs for ETC and defers blobs.
status: stub
chain: eth
block: 19426587
date: 2024-03-13
caption: Blobs carry rollup data more cheaply.
sources:
  - {url: https://ethereum.org/history#dencun, title: "ethereum.org history, Cancun-Deneb"}
  - https://eips.ethereum.org/EIPS/eip-7569
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1121, title: "ECIP-1121: Execution Client Specification Alignment (Olympia Hardfork)"}
seeAlso: [olympia]
---

Cancun activated on Ethereum's execution layer at block 19,426,587 on 2024-03-13, paired with the Deneb consensus upgrade as Dencun. It added transient storage (EIP-1153), the beacon block root in the EVM (EIP-4788), blob transactions (EIP-4844), `MCOPY` (EIP-5656), a restricted `SELFDESTRUCT` (EIP-6780) and the `BLOBBASEFEE` opcode (EIP-7516).

Ethereum Classic has not activated Cancun. [[ecip-1121]], a Draft created 2025-12-14 for the proposed [[olympia]] upgrade, lists EIP-1153, EIP-5656 and EIP-6780 for ETC clients. It defers EIP-4844 and the other blob EIPs and excludes EIP-4788 as beacon related. It sets no activation block.
