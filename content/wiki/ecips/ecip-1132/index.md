---
title: Fork 1 (Wasp) EVM and Protocol Upgrades
summary: Draft Meta ECIP for the Wasp hard fork, adding EIP-7702, a base fee fixed at zero, transient storage, MCOPY and the SELFDESTRUCT change to ETC.
aliases: [ECIP-1132]
status: draft
number: 1132
ecipStatus: Draft
ecipType: Meta
created: 2026-12-09
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1132
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1132, title: "ECIP-1132: Fork 1 (Wasp) EVM and Protocol Upgrades"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/593, title: ECIPs discussion 593}
seeAlso: [wasp, ecip-1131, ecip-1133, london, cancun, prague]
---

[[cody-burns]], [[diego-ll]] and [[istora-mandiri]] created ECIP-1132 on 2026-12-09. It defines the [[wasp]] hard fork, which prepares existing addresses for post-quantum account code and lets developers compile with current Solidity defaults.

It includes five EIPs from Ethereum's [[london]], [[cancun]] and [[prague]] upgrades:

- EIP-1153, transient storage
- EIP-1559, with the base fee fixed at zero as [[ecip-1131|ECIP-1131]] specifies
- EIP-5656, the `MCOPY` opcode
- EIP-6780, `SELFDESTRUCT` only in the transaction that created the contract
- EIP-7702, contract code for an existing address

EIPs that assume proof of stake or blobs are omitted. EIP-2537, EIP-7823, EIP-7883, EIP-7939 and EIP-7951 are deferred to a later fork, and so is the `BASEFEE` opcode of EIP-3198. The activation blocks for Mordor and mainnet are TBD.
