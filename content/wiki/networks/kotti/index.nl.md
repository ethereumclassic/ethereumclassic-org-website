---
title: Kotti-testnet
summary: Een buiten gebruik gesteld Clique Proof-of-Authority-testnet voor Ethereum Classic, gelanceerd in 2018 en in juli 2023 uit Core-Geth verwijderd.
translation: machine
---

Kotti werd in december 2018 gelanceerd als onderdeel van het Görli-testnetinitiatief ([eth-classic/kotti](https://github.com/eth-classic/kotti)). Het gebruikte Clique Proof of Authority en werd omschreven als het eerste PoA-netwerk voor meerdere clients met EVM-ondersteuning ([lanceringsbericht van Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). De munt was Kotti Ether (KOT).

ETC-hard forks werden naast [[mordor]] eerst op Kotti geactiveerd en daarna op het mainnet. Core-Geth v1.12.4 stelde Mystique in januari 2022 in op blok 5,578,000 op Kotti ([release notes](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4)).

Core-Geth v1.12.13 liet de ondersteuning voor Kotti op 2023-07-07 vallen ([release](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13), [PR 552](https://github.com/etclabscore/core-geth/pull/552)). De release notes verwijzen iedereen die het nog synchroniseert naar v1.12.12, of naar v1.12.13 met een geïmporteerde Kotti-genesis. Het chainregister ethereum-lists markeert keten 6 als verouderd zonder RPC-endpoints.
