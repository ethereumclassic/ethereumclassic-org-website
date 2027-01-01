---
title: Testnet Kotti
summary: "Un testnet retiré d’Ethereum Classic en preuve d’autorité Clique, lancé en 2018 et supprimé de Core-Geth en juillet 2023."
translation: machine
---

Kotti a été lancé en décembre 2018 dans le cadre de l’initiative de testnets Görli ([eth-classic/kotti](https://github.com/eth-classic/kotti)). Il utilisait la preuve d’autorité Clique et était présenté comme le premier réseau PoA multiclient avec prise en charge de l’EVM ([article de lancement de Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Sa monnaie était le Kotti Ether (KOT).

Les hard forks d’ETC étaient activés sur Kotti avant le mainnet, en parallèle de [[mordor|Mordor]]. Core-Geth v1.12.4 a fixé Mystique au bloc 5,578,000 sur Kotti en janvier 2022 ([notes de version](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4)).

Core-Geth v1.12.13 a abandonné la prise en charge de Kotti le 2023-07-07 ([version](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13), [PR 552](https://github.com/etclabscore/core-geth/pull/552)). Les notes de version renvoient ceux qui le synchronisent encore vers la version 1.12.12, ou vers la version 1.12.13 avec un genesis Kotti importé. Le registre des chaînes ethereum-lists marque la chaîne 6 comme dépréciée, sans point d’accès RPC.
