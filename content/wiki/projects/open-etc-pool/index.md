---
title: Open ETC Pool
summary: Open-source Ethereum Classic mining pool software in Go, forked from open-ethereum-pool, with Etchash verification and PROP payouts.
status: draft
categories: [pool, mining-software]
links:
  - {kind: repo, url: https://github.com/etclabscore/open-etc-pool}
platforms: [windows, linux]
trust:
  openSource:
    repo: https://github.com/etclabscore/open-etc-pool
    license: GPL-3.0
pool:
  payoutScheme: [PROP]
  stratum: [eth-proxy]
mining-software:
  gpus: [amd, nvidia]
sources:
  - {url: https://github.com/etclabscore/open-etc-pool, title: etclabscore/open-etc-pool}
seeAlso: [core-geth, ecip-1099, ecip-1017, etc-labs]
---

Open ETC Pool is a single Go binary that takes shares over HTTP getwork and Stratum, verifies Etchash ([[ecip-1099]]) proof of work, unlocks blocks and pays miners under the [[ecip-1017]] reward schedule ([README](https://github.com/etclabscore/open-etc-pool)). It is forked from sammy007/open-ethereum-pool and lives in the etclabscore GitHub organisation. A 2026 modernisation moved it onto [[core-geth]] and a new front end, and added Prometheus metrics. It needs Redis and a synced core-geth node on mainnet or Mordor. The README says it pays "PROP payouts only", with no SOLO or PPLNS scheme yet, and it does not support [[nicehash-marketplace|NiceHash]] because it speaks eth-proxy stratum. The licence is GPL-3.0.
