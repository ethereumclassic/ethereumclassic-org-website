---
title: Prague
summary: Ethereum's 2025 Pectra execution upgrade with EIP-7702 code delegation. Draft ETC ECIPs propose taking part of it. None has activated.
status: stub
chain: eth
block: 22431084
date: 2025-05-07
caption: Ordinary accounts can run contract code.
sources:
  - {url: https://ethereum.org/history#pectra, title: "ethereum.org history, Prague-Electra"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1121, title: "ECIP-1121: Execution Client Specification Alignment (Olympia Hardfork)"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1130, title: "ECIP-1130: Bastion EVM and Protocol Upgrades"}
seeAlso: [olympia, ecip-1121, ecip-1130, cancun]
---

Prague activated on Ethereum together with the Electra consensus upgrade at block 22,431,084 on 2025-05-07. Its execution-layer EIPs include EIP-7702 (account code delegation), EIP-2537 (BLS12-381 precompiles), EIP-2935 (historical block hashes in state) and EIP-7623 (higher calldata cost for data-heavy transactions). Staking changes such as EIP-7251 and EIP-7002 belong to proof of stake.

ETC has not adopted these. Draft [[ecip-1121]], the execution-layer part of [[olympia]], lists EIP-7702, EIP-7623, EIP-2537 and EIP-2935 for ETC clients and excludes the proof-of-stake EIPs. Draft [[ecip-1130]], created 2026-06-30, proposes a subset of the Cancun, Prague and Osaka changes in a fork named Bastion.
