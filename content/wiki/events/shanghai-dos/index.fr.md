---
title: Les attaques DoS de Shanghai atteignent ETC
summary: À partir du 2016-09-22, des transactions de spam exploitant des opcodes sous-évalués comme EXTCODESIZE ont ralenti Ethereum, puis ETC, jusqu’à ce qu’ETC en révise le prix lors de son premier hard fork, le 2016-10-25.
caption: Du spam sur des opcodes bon marché bloque les nœuds des deux chaînes.
translation: machine
---

Le 2016-09-22, [[jeffrey-wilcke]], de l’Ethereum Foundation, a annoncé aux mineurs : « Le réseau est attaqué. » Les transactions d’attaque appelaient l’opcode EXTCODESIZE environ 50,000 fois par bloc. L’opération coûtait peu de gas mais obligeait les nœuds à lire l’état sur le disque, si bien que certains blocs mettaient longtemps à être traités ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). [[christian-seberino]] a écrit que les attaques avaient commencé à l’époque de la conférence des développeurs à Shanghai et duré des semaines, avec des instructions sous-évaluées comme EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL et SUICIDE, et qu’ETC avait fini par être attaqué de la même manière ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

[[arvicco]] a écrit le 2016-10-17 que, la semaine précédente, les deux réseaux avaient été rendus « à peine utilisables ». La synchronisation ralentissait et s’arrêtait, les transactions valides attendaient longtemps un bloc, et les nœuds complets Parity et Geth plantaient. Les correctifs des clients ne pouvaient « agir que jusqu’à un certain point », de sorte qu’ETC avait besoin d’un hard fork pour réviser le prix des opérations, tandis qu’Ethereum choisissait le bloc 2,463,000 pour le sien, [[tangerine-whistle]] ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

Le fork d’ETC, [[gas-reprice]], est entré en vigueur au bloc 2,500,000, miné le 2016-10-25 à 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). Le blog du projet n’a signalé aucune scission du réseau ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
