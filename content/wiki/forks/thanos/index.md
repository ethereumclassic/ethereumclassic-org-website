---
title: Thanos
summary: The 2020 ETC upgrade that switched mining to Etchash, doubling the epoch length to slow DAG growth so 4 GB GPUs could keep mining.
status: draft
chain: etc
block: 11700000
date: 2020-11-28
ecips: [ecip-1099]
symbol: composite
caption: Etchash slows the DAG for 4 GB cards.
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1099, title: "ECIP-1099: Calibrate Epoch Duration"}
  - {url: https://etc.blockscout.com/block/11700000, title: ETC block 11700000 on Blockscout}
  - {url: https://ethereumclassic.org/blog/2020-11-27-thanos-hard-fork-upgrade/, title: Thanos Hard Fork Upgrade}
---

Thanos activated at block 11,700,000, mined 2020-11-28 19:48 UTC, at epoch 390. [[ecip-1099]] doubles the Ethash epoch length from 30,000 to 60,000 blocks, which halves the epoch number at the fork. DAG size follows the epoch, so the DAG shrank at activation and has grown at half the earlier rate since. The seed hash still uses the 30,000-block epoch. The changed algorithm is called Etchash. The ECIP estimated that GPUs with 4 GB of memory could keep mining ETC for three or more extra years. Mordor activated it at block 2,520,000.

The announcement: [Thanos Hard Fork Upgrade](/blog/2020-11-27-thanos-hard-fork-upgrade/).
