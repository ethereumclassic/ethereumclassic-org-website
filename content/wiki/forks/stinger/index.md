---
title: Stinger
summary: The second of two planned PQAI forks on ETC. It adds frame transactions, which let an account use post-quantum signatures. The target is Q2 2027.
aliases: [PQAI Fork 2]
status: draft
chain: etc
planned: 4
target: 2027-Q2
ecips: [ecip-1133]
symbol: custom
caption: Accounts can move to post-quantum signatures.
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1133, title: "ECIP-1133: Fork 2 (Stinger) Frame Transactions and Protocol Upgrades"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/593, title: ECIPs discussion 593}
  - {url: https://cc.ethereumclassic.org/calls/65, title: "Community Call 65: Wasp", date: 2026-12-28}
seeAlso: [wasp, community-call-64, community-call-65, glamsterdam, hegota]
---

Stinger is the second fork in the PQAI plan and follows [[wasp]]. [[ecip-1133|ECIP-1133]], by [[cody-burns]], [[diego-ll]] and [[istora-mandiri]], specifies it. It is a Draft that its authors expect to change, and its Mordor and mainnet blocks are TBD.

Its main part is EIP-8141, frame transactions, which Ethereum plans for its [[hegota]] upgrade. A frame transaction is approved by the account's own code or by a verifier in the protocol, and one of the two verifiers is leanSPHINCS, a post-quantum signature scheme. EIP-7851 lets an account switch off its old ECDSA key for good. Moving is each account's own choice, and an existing account can keep its address.

The other ten EIPs are ones that frame transactions depend on, most of them from Ethereum's Amsterdam upgrade (see [[glamsterdam]]). The gas cost of creating state is still open, because Ethereum's figures do not fit ETC's block gas limit of about 8 million.

The target for Stinger is Q2 2027, and it cannot activate before Wasp. ECIP-1133 also keeps it off Mordor until Ethereum fixes the version of EIP-8141 it will activate.
