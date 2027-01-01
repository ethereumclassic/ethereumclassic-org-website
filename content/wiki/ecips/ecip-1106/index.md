---
title: Endorser Transactions
summary: A draft describing endorser transactions, signed on-chain references to a block hash that nodes can use to prefer one chain segment in a dispute.
aliases: [ECIP-1106]
status: stub
number: 1106
ecipStatus: Draft
ecipType: Informational
created: 2020-09-04
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1106
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1106, https://github.com/ethereumclassic/ECIPs/issues/423]
seeAlso: [meowsbits, ecip-1100, ecip-1105]
---

meowsbits wrote ECIP-1106, dated 2020-09-04, in the same period as [[ecip-1100]]. An endorser sends an ordinary transaction whose `data` field carries a block hash, for example `0xff<block hash>`. Each node operator keeps a local list of trusted sender addresses, and when two chain segments compete it prefers the one holding endorsements from those addresses.

The proposal needs no consensus change. The cost of an endorsement is the gas of one transaction. It is an Informational ECIP and remains a Draft.
