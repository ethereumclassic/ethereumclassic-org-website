---
title: Execution Client Specification Alignment (Olympia Hardfork)
summary: A draft listing the Cancun, Prague and Osaka execution-layer EIPs ETC clients would adopt, leaving out fee-market, blob and proof-of-stake changes.
aliases: [ECIP-1121]
status: draft
number: 1121
ecipStatus: Draft
ecipType: Meta
created: 2025-12-14
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1121
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1121, title: "ECIP-1121: Execution Client Specification Alignment (Olympia Hardfork)"}
  - {url: https://github.com/ethereumclassic/ECIPs/discussions/530, title: Olympia ECIPs discussion}
  - {url: https://github.com/ethereumclassic/ECIPs/commits/master/_specs/ecip-1121.md, title: ECIP-1121 commit history}
  - {url: https://ethereumclassic.org/blog/2025-12-16-the-etc-fee-market-debate, title: The ETC Fee Market Debate, date: 2026-03-30}
seeAlso: [olympia, cancun, prague, fusaka, ecip-1130]
---

ECIP-1121 was created on 2025-12-14 with "Ethereum Classic Community" as author. It calls itself the execution-layer bookend for the Olympia option set, ECIPs 1111 to 1120.

It lists EIPs from Ethereum's [[cancun]], [[prague]] and [[fusaka]] upgrades that do not need proof of stake or blobs. Among them are transient storage (EIP-1153), MCOPY (EIP-5656), the SELFDESTRUCT change in EIP-6780, BLS12-381 and secp256r1 precompiles (EIP-2537, EIP-7951), set-code transactions (EIP-7702), historical block hashes in state (EIP-2935), the CLZ opcode (EIP-7939) and the eth_config RPC method (EIP-7910). Blob EIPs such as EIP-4844 are deferred, beacon chain EIPs are omitted, and EIP-1559 and EIP-3198 are left to the fee-market ECIPs.

The 2026-03-30 fee market post on the ETC blog describes it as "broadly non-controversial" and able to proceed apart from the treasury debate. Activation blocks are TBD, and it is a Draft. [[ecip-1130]] covers similar ground with a narrower set.
