---
title: Wasp
summary: The first of two planned PQAI forks on ETC. It adds EIP-7702 and a base fee fixed at zero. Mordor is targeted for early February 2027 and mainnet for Q1 2027.
aliases: [PQAI Fork 1]
status: draft
chain: etc
planned: 2
target: 2027-Q1
ecips: [ecip-1132, ecip-1131]
symbol: custom
caption: Accounts can run code, and the base fee is zero.
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1132, title: "ECIP-1132: Fork 1 (Wasp) EVM and Protocol Upgrades"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1131, title: "ECIP-1131: Zero Base Fee"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/593, title: ECIPs discussion 593}
  - {url: https://cc.ethereumclassic.org/calls/65, title: "Community Call 65: Wasp", date: 2026-12-28}
seeAlso: [stinger, community-call-64, community-call-65, cancun, prague, london]
---

Wasp is the first of the two forks in the PQAI plan, which prepares Ethereum Classic accounts for the day a quantum computer can break today's signatures. [[ecip-1132|ECIP-1132]], by [[cody-burns]], [[diego-ll]] and [[istora-mandiri]], specifies it. It is a Draft, and its Mordor and mainnet blocks are TBD.

The fork takes five EIPs from Ethereum's [[london]], [[cancun]] and [[prague]] upgrades:

- EIP-7702 lets an existing address run contract code. An account can later use it to move to post-quantum signatures and keep its address.
- EIP-1559 brings the newer transaction format. [[ecip-1131|ECIP-1131]] fixes the base fee at zero, so nothing is burned and miners receive the whole fee.
- EIP-1153 adds transient storage.
- EIP-5656 adds the `MCOPY` opcode.
- EIP-6780 limits `SELFDESTRUCT` to contracts created in the same transaction.

A public devnet has run Wasp since 2026-12-20 with [[core-geth]], [[geth-classic]], [[nethermind-etc-plugin]] and [[retc]]. On [[community-call-65]] the client maintainers agreed to aim for a Mordor activation in early February 2027. The target for mainnet is Q1 2027. Every node needs a new release before the fork, and the [PQAI page](/pqai/) follows how far each client is. [[stinger]] is the second fork.
