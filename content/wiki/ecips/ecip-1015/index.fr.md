---
title: Modifications à long terme du coût en gas des opérations intensives en E/S contre les attaques par spam de transactions
summary: A apporté à ETC la nouvelle tarification du gas de l’EIP-150 pour les opcodes intensifs en E/S après les attaques par spam de 2016. Activée au bloc 2,500,000 le 2016-10-25 lors du fork Gas Reprice.
translation: machine
---

En octobre 2016, Ethereum comme Ethereum Classic ont été visés par un spam de transactions qui exploitait des opcodes sous-tarifés pour ralentir la synchronisation des nœuds et le traitement des blocs. Ethereum a répondu par l’EIP-150 au bloc 2,463,000 lors de [[tangerine-whistle]]. L’ECIP-1015, rédigée par [[cody-burns]] et créée le 2016-10-25, a adopté les mêmes changements de gas pour ETC selon son propre processus, à un bloc distinct.

Le fork s’est activé au bloc 2,500,000 le 2016-10-25. L’[annonce](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork) demandait aux opérateurs de nœuds d’utiliser Classic geth ou Parity, car la version 1.4.18 de geth de l’Ethereum Foundation ne gérait pas correctement l’option `--oppose-dao-fork` au bloc du fork d’ETH. Ce fut le premier hard fork d’ETC après la scission liée à The DAO. Voir [[gas-reprice]].
