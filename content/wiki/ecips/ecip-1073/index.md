---
title: Xichun EVM and Protocol Upgrades
summary: Withdrawn 2019 proposal named Xichun that would have shipped Istanbul to ETC behind account versioning (ECIP-1040), keeping old contracts on version 0.
aliases: [ECIP-1073]
status: stub
number: 1073
ecipStatus: Withdrawn
ecipType: Meta
created: 2019-11-14
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1073
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1073, https://github.com/ethereumclassic/ECIPs/issues/81]
seeAlso: [ecip-1040, ecip-1072, ecip-1074, ecip-1088]
---

Wei Tang ([[wei-tang]]) wrote ECIP-1073 on 2019-11-14. It proposed enabling account versioning from [[ecip-1040]], freezing existing behaviour on version 0, and turning on all six Istanbul EIPs, EIP-1884 included, only for contracts deployed as version 1. At the time Parity Ethereum and Multi-Geth supported account versioning and Hyperledger Besu did not.

The proposal was withdrawn. ETC adopted the Istanbul changes without account versioning in Phoenix ([[ecip-1088]]).
