---
title: Comining
summary: Multi-coin mining pool that lists ETC first, mining to an internal pool account with servers in Russia, Europe, the US, Singapore and Hong Kong.
status: stub
categories: [pool]
links:
  - {kind: homepage, url: https://comining.io/}
pool:
  regions: [RU, EU, US, SG, HK]
  stratum: [ru.gtpool.io:9999, eu.gtpool.io:9999, us.gtpool.io:9999, sg.gtpool.io:9999, hk.gtpool.io:9999]
sources:
  - {url: https://comining.io/, title: Comining}
---

Comining has run since 2017. Miners point at a pool account instead of a 0x address and set their own payout threshold per coin. One port, 9999 for TCP and 9009 for SSL, serves every coin. The pool lists support for Etchash ASICs from BITMAIN, Innosilicon and Yami, and for hashrate rented through [[nicehash-marketplace|NiceHash]] and [[mining-rig-rentals|MiningRigRentals]].
