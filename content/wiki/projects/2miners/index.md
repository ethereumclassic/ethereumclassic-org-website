---
title: 2Miners
summary: A multi-coin mining pool with an Etchash pool for ETC, offering PPLNS at a 1% fee and a separate SOLO pool at 1.5%.
iconBackground: light
status: stub
categories: [pool]
links:
  - {kind: homepage, url: https://2miners.com/etc-mining-pool}
  - {kind: app, url: https://2miners.com/solo-etc-mining-pool, label: SOLO pool}
pool:
  fee: 1
  payoutScheme: [PPLNS, SOLO]
  minPayout: 0.1
  regions: [Europe, North America, Asia]
  stratum: [stratum+tcp://etc.2miners.com:1010, stratum+tcp://solo-etc.2miners.com:5050]
sources:
  - {url: https://2miners.com/etc-mining-pool, title: 2Miners Ethereum Classic Mining Pool}
  - {url: https://2miners.com/solo-etc-mining-pool, title: 2Miners Ethereum Classic SOLO Mining Pool}
---

2Miners runs an ETC pool on the Etchash algorithm. The main pool pays out on PPLNS with a 1% fee, and a separate SOLO pool charges 1.5%. Both pay automatically every two hours once a miner reaches 0.1 ETC, and the pool covers the transaction fee ([pool page](https://2miners.com/etc-mining-pool), [SOLO page](https://2miners.com/solo-etc-mining-pool)). The pool page lists dedicated servers in Europe, the US and Asia.
