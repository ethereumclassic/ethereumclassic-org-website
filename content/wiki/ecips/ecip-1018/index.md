---
title: (Epoch Decay) Monetary Policy and Final Modification to the Ethereum Classic Emission Schedule
summary: A withdrawn 2017 monetary policy draft that would cut block and uncle rewards every 30,000-block epoch from block 5,010,000 until they reached zero.
aliases: [ECIP-1018]
status: stub
number: 1018
ecipStatus: Withdrawn
ecipType: Standards Track
ecipCategory: Core
created: 2017-01-19
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1018
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1018, title: ECIP-1018 (Epoch Decay) Monetary Policy}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1017, title: ECIP-1017}
seeAlso: [ecip-1017, ecip-1019]
---

ECIP-1018 was written by Mike Boremi and created on 2017-01-19 as an alternative to [[ecip-1017]]. It proposed a fixed decay of miner and uncle rewards at every epoch of 30,000 blocks, starting at epoch 167 (block 5,010,000). Once rewards reached zero, transaction fees would be the only payment to miners. The spec listed several decay rates with the resulting supply and end block. It was withdrawn, and ECIP-1017 was adopted in the [[gotham]] fork.
