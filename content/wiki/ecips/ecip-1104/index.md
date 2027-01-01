---
title: Mystique EVM and Protocol Upgrades
summary: The Mystique hard fork spec, bringing Ethereum's London changes to ETC at block 14,525,000 in February 2022 without the EIP-1559 fee burn.
aliases: [ECIP-1104]
status: draft
number: 1104
ecipStatus: Final
ecipType: Meta
created: 2021-07-28
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1104
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1104
  - https://github.com/ethereumclassic/ECIPs/discussions/440
  - {url: https://ethereumclassic.org/blog/2022-02-13-mystique-hard-fork-success, title: Mystique Hard Fork Successful!, date: 2022-02-13}
seeAlso: [mystique, london, cody-burns, ecip-1017]
---

Cody Burns wrote ECIP-1104 on 2021-07-28. From London it takes EIP-3529, which removes the SELFDESTRUCT gas refund and reduces SSTORE refunds, and EIP-3541, which rejects new contracts whose code starts with the 0xEF byte.

It leaves out EIP-1559 and the BASEFEE opcode (EIP-3198) because a burned base fee conflicts with the monetary policy of [[ecip-1017]]. It also leaves out the EIP-3554 difficulty bomb delay, since ETC had already removed the bomb. Activation blocks were 5,520,000 on Mordor, 5,578,000 on Kotti and 14,525,000 on mainnet, where [[mystique]] activated on 2022-02-12. The ECIP lists Core-Geth and Hyperledger Besu as the implementing clients. The ECIP is Final.
