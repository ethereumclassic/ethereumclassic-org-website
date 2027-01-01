---
title: Fusaka
summary: Ethereum's 2025-12-03 upgrade adding PeerDAS, a transaction gas cap and the CLZ opcode. Draft ECIP-1121 lists its execution EIPs for ETC, minus blobs.
status: draft
chain: eth
block: 23935694
date: 2025-12-03
caption: Nodes sample blob data instead of downloading all of it.
sources:
  - {url: https://ethereum.org/history, title: "ethereum.org history, Fusaka"}
  - https://eips.ethereum.org/EIPS/eip-7607
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1121, title: "ECIP-1121: Execution Client Specification Alignment (Olympia Hardfork)"}
seeAlso: [olympia]
---

Fusaka (Fulu on the consensus layer, Osaka on the execution layer) activated on Ethereum at block 23,935,694 on 2025-12-03 at 21:49 UTC. EIP-7607 lists its changes. The main one is PeerDAS (EIP-7594), where nodes sample blob data instead of downloading all of it. Others include a per-transaction gas cap of 2^24 (EIP-7825), bounds and higher gas costs for `MODEXP` (EIP-7823, EIP-7883), a 10 MiB block size cap (EIP-7934), the `CLZ` opcode (EIP-7939) and a secp256r1 precompile (EIP-7951).

Ethereum Classic has not activated Fusaka. [[ecip-1121]], a Draft for the proposed [[olympia]] upgrade, lists EIP-7825, EIP-7883, EIP-7910, EIP-7934, EIP-7935, EIP-7939 and EIP-7951 for ETC clients. It defers the blob EIPs, excludes EIP-7917 as beacon related and excludes eth/69 (EIP-7642) because it drops total difficulty. It sets no activation block.
