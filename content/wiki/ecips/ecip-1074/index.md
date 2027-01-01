---
title: Tanchun EVM and Protocol Upgrades
summary: Withdrawn 2019 proposal named Tanchun that combined Istanbul with account versioning and the Kunming forward-compatible EVM changes.
aliases: [ECIP-1074]
status: stub
number: 1074
ecipStatus: Withdrawn
ecipType: Meta
created: 2019-11-14
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1074
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1074, https://github.com/ethereumclassic/ECIPs/issues/81, https://ecips.ethereumclassic.org/ECIPs/ecip-1065]
seeAlso: [ecip-1040, ecip-1065, ecip-1072, ecip-1073]
---

Wei Tang ([[wei-tang]]) wrote ECIP-1074 on 2019-11-14 as the most far-reaching of the three Istanbul options. It first enabled the Kunming specification ([[ecip-1065]]), then defined a version 1 account type under [[ecip-1040]] with the Istanbul EIPs plus 39-UNGAS, which removes observable gas behaviour from the EVM, and 40-UNUSED, which blocks deployment of unused opcodes.

No client implemented the full package and the proposal was withdrawn.
