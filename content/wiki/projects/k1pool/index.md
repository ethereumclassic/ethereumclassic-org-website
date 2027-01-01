---
title: K1Pool
summary: A multi-coin mining pool with an Etchash pool for ETC on RBPPS+ and a separate SOLO pool, charging a 1% fee by default.
status: draft
categories: [pool]
links:
  - {kind: homepage, url: https://k1pool.com/}
  - {kind: app, url: https://k1pool.com/pool/etc, label: ETC pool}
  - {kind: app, url: https://k1pool.com/pool/etcsolo, label: ETC SOLO pool}
  - {kind: docs, url: https://k1pool.com/pool/etc/how-to-start, label: How to start}
  - {kind: telegram, url: https://t.me/k1pool}
pool:
  fee: 1
  payoutScheme: [RBPPS+, SOLO]
  minPayout: 0.1
  regions: [Europe, USA, China, Russia]
  stratum: [stratum+tcp://eu.etc.k1pool.com:3831, stratum+tcp://us.etc.k1pool.com:3831, stratum+tcp://cn.etc.k1pool.com:3831, stratum+tcp://ru.etc.k1pool.org:3831]
sources:
  - {url: https://k1pool.com/, title: K1Pool}
  - {url: https://k1pool.com/pool/etc/how-to-start, title: K1Pool ETC how to start, date: 2026-12-31}
  - {url: https://k1pool.com/pool/etc, title: K1Pool ETC pool, date: 2026-12-31}
  - {url: https://k1pool.com/reward-systems, title: K1Pool reward systems, date: 2026-12-31}
  - {url: https://miningpoolstats.stream/ethereumclassic, title: MiningPoolStats Ethereum Classic pools, date: 2026-12-31}
---

K1Pool's main ETC pool pays on RBPPS+, and in its SOLO pool the finder keeps the whole block reward ([reward systems](https://k1pool.com/reward-systems)). The fee is 1% and the minimum payout is 0.1 ETC ([ETC pool](https://k1pool.com/pool/etc)). Miners log in with a K1Pool account id, and servers sit in Europe, the USA, China and Russia ([how to start](https://k1pool.com/pool/etc/how-to-start)).
