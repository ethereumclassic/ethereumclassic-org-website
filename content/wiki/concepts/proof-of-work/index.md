---
title: Proof of Work
summary: The consensus rule Ethereum Classic keeps, where miners spend computing work to order blocks. ETC mines with Etchash since block 11,700,000.
keywords: [proof of work, pow]
status: stub
sameAs: [https://en.wikipedia.org/wiki/Proof_of_work]
sources: [https://ethereumclassic.org/why-classic/proof-of-work/, https://ecips.ethereumclassic.org/ECIPs/ecip-1099, https://ecips.ethereumclassic.org/ECIPs/ecip-1049, https://ethereum.org/en/roadmap/merge/, https://bitcoin.org/bitcoin.pdf]
seeAlso: [why-proof-of-work, thanos, merge-hashrate, eth-btc-etc]
---

Read the essay [[why-proof-of-work]].

Ethereum Classic has used proof of work since its first block. It mined with Ethash until the [[thanos]] upgrade at block 11,700,000 on 2020-11-28, which activated [[ecip-1099]]. That ECIP doubles the DAG epoch length from 30,000 to 60,000 blocks, and the modified algorithm is called Etchash. A proposal to move to Keccak-256, [[ecip-1049]], is marked Withdrawn. Ethereum switched to proof of stake at the [Merge](https://ethereum.org/en/roadmap/merge/) on 2022-09-15, and GPU miners moved to ETC in the days after ([[merge-hashrate]]).
