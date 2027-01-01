---
title: Base Fee Market and Redirection
summary: The core Olympia ECIP. It would activate EIP-1559 and EIP-3198 on ETC and credit the base fee to a fixed vault address instead of burning it.
aliases: [ECIP-1111]
status: draft
number: 1111
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2025-07-04
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1111
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1111, title: "ECIP-1111: Base Fee Market and Redirection"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/530, title: Olympia ECIPs discussion}
  - {url: https://ethereumclassic.org/blog/2025-07-04-olympia-upgrade-draft-review, title: "Olympia Upgrade: ECIPs 1111-1114 Open for Community Review", date: 2025-07-04}
  - {url: https://ethereumclassic.org/blog/2025-12-16-the-etc-fee-market-debate, title: The ETC Fee Market Debate, date: 2026-03-30}
seeAlso: [olympia, london, ecip-1112, ecip-1116, ecip-1120]
---

[[cody-burns]] and [[chris-mercer]] created ECIP-1111 on 2025-07-04 as the first of the Olympia ECIPs. The ETC blog opened them for community review the same day.

The ECIP adopts the EIP-1559 fee market and the BASEFEE opcode (0x48) from Ethereum's [[london]] upgrade. Where Ethereum burns the base fee, ECIP-1111 credits it to a `SOVEREIGNTY_VAULT` address held in each client's chain configuration, so changing that address takes another hard fork. The credit happens inside each transaction's state transition as a direct balance write, and no contract code runs. Block rewards under [[ecip-1017]] and priority-fee tips to miners are unchanged.

The base fee starts at 1 gwei at the fork block, and a separate permanent floor of 1 gwei applies at every block after it. The vault account itself is specified in [[ecip-1112]]. Alternatives that route the base fee to miners are [[ecip-1116]] and [[ecip-1120]]. Activation blocks for Mordor and mainnet are TBD, and the ECIP is a Draft.
