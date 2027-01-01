---
title: Bastion EVM and Protocol Upgrades
summary: Draft Meta ECIP for the Bastion hard fork, adding eight Cancun, Prague and Osaka EVM changes to ETC, among them transient storage, MCOPY and P-256 signatures.
aliases: [ECIP-1130]
status: draft
number: 1130
ecipStatus: Draft
ecipType: Meta
created: 2026-06-30
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1130
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1130, title: "ECIP-1130: Bastion EVM and Protocol Upgrades"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/575, title: ECIP-1130 discussion}
  - {url: https://github.com/ethereumclassic/ECIPs/commits/master/_specs/ecip-1130.md, title: ECIP-1130 commit history}
seeAlso: [cancun, prague, fusaka, ecip-1121, ecip-1109]
---

[[diego-ll]] and [[istora-mandiri]] created ECIP-1130 on 2026-06-30, and it was merged into the ECIPs repo on 2026-07-05. It follows the format of the Spiral ECIP, [[ecip-1109]].

The included EIPs are EIP-1153 (TLOAD and TSTORE), EIP-5656 (MCOPY), EIP-6780 (SELFDESTRUCT only in the creating transaction), EIP-2537 (BLS12-381 precompiles), EIP-7823 and EIP-7883 (bounds and repricing for MODEXP), EIP-7939 (CLZ) and EIP-7951 (the P256VERIFY precompile used for passkey signatures). They come from Ethereum's [[cancun]], [[prague]] and [[fusaka]] upgrades.

Proof-of-stake, blob and fee-market EIPs are omitted. EIP-2935, EIP-7623, EIP-7702, EIP-7825 and EIP-7935 are deferred to a later ECIP. Bastion makes no change to fees, keeping the position [[ecip-1104]] took for Mystique. Activation blocks for Mordor and mainnet are TBD.
