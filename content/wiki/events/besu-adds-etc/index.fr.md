---
title: Hyperledger Besu ajoute ETC
summary: Entre le 2019-11-08 et le 2019-11-15, Hyperledger Besu a fusionné quatre pull requests de ChainSafe pour Ethereum Classic, publiées dans Besu 1.3.5 le 2019-11-20.
caption: Le client Java intègre la prise en charge d’ETC apportée par ChainSafe.
translation: machine
---

Le 2019-09-10, [[bob-summerwill]] a annoncé que l’[[etc-cooperative]] « finançait ChainSafe pour implémenter la prise en charge d’Ethereum Classic dans le code de Hyperledger Besu » ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). Le code a été écrit par Edward Mack sur des branches de [[chainsafe]]. La PR 176, fusionnée le 2019-11-08, ajoutait « la lecture de la configuration du réseau classic et du testnet kotti » et un validateur de pairs pour le bloc du fork de The DAO ([PR 176](https://github.com/besu-eth/besu/pull/176)). Les forks d’ETC ont suivi. [[die-hard|DieHard]] (ECIP-1010 et ECIP-1015) a été fusionné le 2019-11-12 ([PR 177](https://github.com/besu-eth/besu/pull/177)), [[gotham]] avec la politique monétaire de l’ECIP-1017 le 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178)) et [[atlantis]] le 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)).

Besu 1.3.5, publié le 2019-11-20, listait les quatre avec la mention « merci à edwardmack » ([version](https://github.com/besu-eth/besu/releases/tag/1.3.5)). [[donald-mcintyre]] a écrit plus tard que « l’ETC Cooperative a financé l’intégration de la prise en charge d’ETC dans le logiciel principal Hyperledger Besu ; il ne s’agit donc pas d’une version en aval de la branche principale, comme l’est Core Geth » ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
