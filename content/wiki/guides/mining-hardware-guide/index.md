---
title: Mining Hardware Guide
summary: Hardware for mining ETC with Etchash, the ECIP-1099 variant of Ethash, covering GPU memory and the DAG, and ASICs that support Etchash.
keywords: [mining hardware, gpu, asic, asics]
status: draft
order: 1
difficulty: beginner
platforms: [hardware]
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1099, title: "ECIP-1099: Calibrate Epoch Duration"}
  - {url: https://minerstat.com/dag-size-calculator, title: DAG Size Calculator, date: 2026-10-27}
redirectFrom: [/mining/hardware]
seeAlso: [ecip-1099, thanos, proof-of-work]
relations:
  partOf: [mining]
---

Ethereum Classic is mined with the hardware and software that mined Ethereum until it moved to Proof of Stake on 2022-09-15. To start, point them at a [mining pool](/mining-pools/) that supports Ethereum Classic.

## Etchash

Ethereum Classic's mining algorithm is Ethereum's Ethash with one small change. In late 2020, during the [Thanos upgrade](/blog/2020-11-27-thanos-hard-fork-upgrade/), ETC implemented [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), which turned Ethash into what became known as Etchash.

The DAG is the data set a miner holds in memory, and it grows with the chain. In 2020 Ethereum's DAG passed 4 GB, and GPUs with 4 GB of memory could no longer mine ETH. Ethereum Classic made the change so that those cards could go on mining ETC for some years.

## Hardware Requirements

There are two main types of hardware that can be used to profitably mine Ethereum Classic.

### GPUs

The best graphics cards for mining Ethereum Classic are the ones that use the least power for their hashrate. A card also needs more memory than the DAG, which was 4.34 GB on 2026-10-27, so cards with 4 GB no longer work. Before picking a GPU, look for reviews about mining Etchash. You can search online for the "Best GPUs for mining Ethereum Classic in [current year]" for suggestions, and visit [[whattomine|WhatToMine]] ([GPU coins list](https://whattomine.com/coins?e4g=true)) for more info.

### ASICs

ASICs, or Application Specific Integrated Circuits, are specially manufactured chips that are designed, as the name suggests, to mine just one specific algorithm. Originally, due to the memory-intense requirements of the DAG, Ethash was fairly resistant to ASICs, but with time, like all profitable algorithms, there was a big incentive to build ASICs for Ethash, which did come to market.

A range of ASIC miners for Ethereum Classic are available and can be found by searching online for "Ethash ASIC Miners". Check the manufacturer's specification for Etchash support.

## Support

For further help and guidance from other miners in the ETC community, you can reach out in the #mining channel on [Discord](/channels/).

## DAG Size in 2026

[[ecip-1099]] doubled the epoch length from 30,000 to 60,000 blocks at block 11,700,000 in the [[thanos]] upgrade, which halved the DAG and slowed its growth. The proposal expected 4 GB cards to keep mining for three more years. On 2026-10-27 [minerstat](https://minerstat.com/dag-size-calculator) put the Etchash DAG at 4.34 GB in epoch 427. Its estimate for the DAG passing 6 GB is 2032-04-09.
