---
title: Hyperledger Besu aggiunge ETC
summary: Tra il 2019-11-08 e il 2019-11-15 Hyperledger Besu ha integrato quattro pull request di ChainSafe per Ethereum Classic, pubblicate in Besu 1.3.5 il 2019-11-20.
caption: Il client Java integra il supporto a ETC di ChainSafe.
translation: machine
---

Il 2019-09-10 [[bob-summerwill]] ha annunciato che la [[etc-cooperative]] stava “finanziando ChainSafe per implementare il supporto a Ethereum Classic nel codice di Hyperledger Besu” ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). Il codice proveniva da Edward Mack, su branch di [[chainsafe]]. La PR 176, integrata il 2019-11-08, ha aggiunto la “lettura della configurazione per la rete classic e la rete di test kotti” e un validatore dei peer per il blocco del fork della DAO ([PR 176](https://github.com/besu-eth/besu/pull/176)). Sono poi seguiti i fork di ETC. [[die-hard|DieHard]] (ECIP-1010 ed ECIP-1015) è stato integrato il 2019-11-12 ([PR 177](https://github.com/besu-eth/besu/pull/177)), [[gotham]] con la politica monetaria di ECIP-1017 il 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178)) e [[atlantis]] il 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)).

Besu 1.3.5, pubblicato il 2019-11-20, li elencava tutti e quattro con un “grazie a edwardmack” ([versione](https://github.com/besu-eth/besu/releases/tag/1.3.5)). [[donald-mcintyre]] ha scritto in seguito che “la ETC Cooperative ha finanziato l'integrazione del supporto a ETC nel software principale di Hyperledger Besu, che quindi non è una versione derivata dal principale come lo è Core Geth” ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
