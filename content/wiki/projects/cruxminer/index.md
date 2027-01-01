---
title: Cruxminer
status: stub
categories: [mining-software]
links:
  - {kind: homepage, url: https://github.com/cruxpool/cruxminer/releases}
  - {kind: repo, url: https://github.com/cruxpool/cruxminer}
platforms: [windows, linux]
mining-software:
  gpus: [amd, nvidia]
sources:
  - {url: https://cruxpool.com/cruxminer, title: Liveness probe of cruxpool.com/cruxminer, date: 2026-10-29}
  - {url: https://github.com/cruxpool/cruxminer, title: cruxpool/cruxminer on GitHub, date: 2026-10-29}
---

Cruxminer is Cruxpool's GPU miner. Its [README](https://github.com/cruxpool/cruxminer) calls it an Ethash miner for ETH and ETC on Nvidia and AMD cards, and its only release, [v0.1.0](https://github.com/cruxpool/cruxminer/releases), came out on 2019-10-25 for Windows and Linux. That release predates the Etchash change of [[ecip-1099]], which ETC activated in the [[thanos]] upgrade on 2020-11-28. Cruxpool no longer links the miner.
