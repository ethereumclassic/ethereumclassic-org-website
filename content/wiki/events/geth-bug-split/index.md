---
title: Geth Bug Splits the ETC Chain
summary: On 2021-09-03 the go-ethereum consensus bug that had split Ethereum a week earlier split Ethereum Classic, leaving unpatched Core-Geth v1.12.0 nodes and about 20% of hashrate on the wrong chain.
aliases: [CVE-2021-39137]
status: draft
kind: incident
chain: etc
date: 2021-09-03
caption: The Geth exploit leaves unpatched Core-Geth nodes on a minority chain.
sources:
  - {url: https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305, title: "Ethereum Classic Chain Split Announcement — Sept 03 2021", date: 2021-09-04}
  - {url: https://github.com/etclabscore/core-geth/releases/tag/v1.12.1, title: "Clever Mechanics (v1.12.1)", date: 2021-08-27}
  - {url: https://github.com/etclabscore/core-geth/pull/407, title: "core/vm: optimize byte copying", date: 2021-08-27}
  - {url: https://github.com/advisories/GHSA-9856-9gg9-qcmq, title: "Ethereum Contains Consensus Flaw During Block Processing", date: 2021-08-30}
  - {url: https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/, title: "After Ethereum, it was Ethereum Classic's turn to survive the Geth exploit", date: 2021-09-04}
  - {url: https://github.com/ethereumclassic/ethereumclassic.github.io/blob/master/content/knowledge/history/timeline.yaml, title: "ethereumclassic.org history timeline, gethBugs entry"}
seeAlso: [core-geth, stevan-lohja, blockscout, expedition-explorer, core-geth-launch, coop-funds-core-geth]
---

A memory-corruption bug in the Geth EVM, CVE-2021-39137, made vulnerable nodes compute a different state root for a crafted transaction. It was exploited on Ethereum at block 13107518, splitting off a minority chain ([GitHub advisory](https://github.com/advisories/GHSA-9856-9gg9-qcmq)) on 2021-08-27 ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)). [[core-geth]] shipped the fix that day in v1.12.1, which "fixes a critical security vulnerability for all supported networks" ([Core-Geth](https://github.com/etclabscore/core-geth/releases/tag/v1.12.1)). Its pull request said the change "fixes the EVM issue that caused the mainnet split" ([Core-Geth](https://github.com/etclabscore/core-geth/pull/407)).

On 2021-09-03 the exploit reached Ethereum Classic. [[stevan-lohja]] wrote that "~20% of the ETC mainnet hash rate had fallen off", which he took to be miners and pools on the unpatched Core-Geth v1.12.0. Core-Geth operators had to move to v1.12.1 or later. Hyperledger Besu operators did not, since "the vulnerability is specific to Go-Ethereum distributions". [[blockscout]], Ethercluster and [[expedition-explorer]] stayed on the correct chain, and an update to the post said the network "recovered in 48 hrs since the Geth exploit was deployed" ([Stevan Lohja](https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305)). Daily issuance fell to 20.3k ETC, its lowest in two months ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)).
