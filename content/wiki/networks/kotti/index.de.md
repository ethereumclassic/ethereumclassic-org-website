---
title: Kotti-Testnet
summary: Ein eingestelltes Clique-Proof-of-Authority-Testnet für Ethereum Classic, 2018 gestartet und im Juli 2023 aus Core-Geth entfernt.
translation: machine
---

Kotti startete im Dezember 2018 im Rahmen der Görli-Testnet-Initiative ([eth-classic/kotti](https://github.com/eth-classic/kotti)). Es verwendete Clique-Proof-of-Authority und wurde als erstes Client-übergreifendes PoA-Netzwerk mit EVM-Unterstützung beschrieben ([Beitrag zum Start von Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Seine Coin war Kotti Ether (KOT).

ETC-Hard-Forks wurden neben [[mordor]] vor dem Mainnet auf Kotti aktiviert. Core-Geth v1.12.4 setzte Mystique im Januar 2022 auf Block 5,578,000 von Kotti an ([Release Notes](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4)).

Core-Geth v1.12.13 entfernte am 2023-07-07 die Unterstützung für Kotti ([Release](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13), [PR 552](https://github.com/etclabscore/core-geth/pull/552)). Die Release Notes verweisen alle, die es noch synchronisieren, auf v1.12.12 oder auf v1.12.13 mit importierter Kotti-Genesis. Die Chain-Registry ethereum-lists kennzeichnet Chain 6 als abgekündigt und ohne RPC-Endpunkte.
