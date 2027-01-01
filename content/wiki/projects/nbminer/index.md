---
title: NBMiner
summary: A closed-source GPU miner for Windows and Linux that mines ETC on Etchash for a 1% dev fee, with no release since v42.3 in September 2022.
status: stub
categories: [mining-software]
links:
  - {kind: repo, url: https://github.com/NebuTech/NBMiner/releases}
  - {kind: docs, url: https://github.com/NebuTech/NBMiner}
platforms: [windows, linux]
mining-software:
  gpus: [amd, nvidia]
sources:
  - {url: https://github.com/NebuTech/NBMiner, title: NBMiner on GitHub}
  - {url: https://github.com/NebuTech/NBMiner/releases, title: NBMiner releases}
---

NBMiner by NebuTech mines Etchash for ETC on NVIDIA and AMD GPUs with a default dev fee of 1%. The `--fee` flag accepts 0 to 5, and setting it to 0 turns off the fee at a lower hashrate ([README](https://github.com/NebuTech/NBMiner)). It claimed a full unlock of ETH and ETC hashrate on NVIDIA LHR cards, which stops working on newer Windows and Linux drivers. The last release was v42.3 on 2022-09-02 ([releases](https://github.com/NebuTech/NBMiner/releases)).
