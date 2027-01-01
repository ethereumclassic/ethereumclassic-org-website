---
title: Calibrate Epoch Duration
summary: Etchash. Doubles the Ethash epoch length to 60,000 blocks to slow DAG growth, activated in the Thanos fork at block 11,700,000.
aliases: [ECIP-1099, Etchash]
status: draft
number: 1099
ecipStatus: Final
ecipType: Standards Track
ecipCategory: Core
created: 2020-09-10
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1099
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1099
  - https://github.com/ethereumclassic/ECIPs/issues/368
  - {url: https://ethereumclassic.org/blog/2020-11-27-thanos-hard-fork-upgrade, title: Thanos Hard Fork Upgrade, date: 2020-11-27}
  - https://github.com/etclabscore/go-etchash
seeAlso: [thanos, ecip-1043, luke-williams, ecip-1093, ecip-1095]
relations:
  supersedes: [ecip-1043]
---

Luke Williams (iquidus) wrote ECIP-1099 on 2020-09-10 as a replacement for [[ecip-1043]]. Ethash grows its DAG every 30,000 blocks, and by late 2020 the DAG was close to 4 GB, which would soon push 4 GB GPUs off the network. ECIP-1099 doubles the epoch length to 60,000 blocks while keeping the old seed schedule, which cuts the DAG size and halves its growth rate. The modified algorithm is called Etchash.

It activated in the [[thanos]] hard fork at block 11,700,000 (epoch 390) on 2020-11-28, and at block 2,520,000 on Mordor. Kotti, a proof of authority testnet, needed no change. Core-Geth and Hyperledger Besu implemented it, and the ETC Labs go-etchash library and open-etc-pool supported it for mining. The ECIP is Final.
