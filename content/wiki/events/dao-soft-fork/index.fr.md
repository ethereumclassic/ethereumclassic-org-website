---
title: Le soft fork de The DAO est proposé puis abandonné
summary: Le 2016-06-24, Geth 1.4.8 et Parity 1.2.0 ont permis aux mineurs de voter pour un soft fork gelant les fonds de The DAO, et après la découverte d’une faille de déni de service le 2016-06-28, le vote a échoué au bloc 1,800,000.
aliases: [DAO Wars Soft Fork]
caption: Les mineurs votent sur le gel des fonds de The DAO, puis l’abandonnent à cause d’une faille DoS.
translation: machine
---

Le 2016-06-24, Péter Szilágyi a annoncé Geth 1.4.8, nom de code « DAO Wars », et a indiqué que Parity 1.2.0 comportait un mécanisme similaire. Les mineurs qui lançaient Geth avec `--dao-soft-fork` abaissaient les limites de gas des blocs « vers Pi million », les autres les maintenaient à 4.7 millions. Si le bloc décisif 1800000 avait une limite de gas de 4M ou moins, les clients mis à jour bloqueraient les transactions DAO libérant des fonds, pour toutes les DAO, en laissant quelques comptes sur liste blanche les restituer ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). Coinfox a cité un utilisateur de Reddit selon qui « il ne semble pas possible que ce truc ait été testé correctement » ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

Le 2016-06-28, Tjaden Hess, River Keefer et Emin Gün Sirer ont mis en évidence un vecteur de déni de service. Avec ce fork, les transactions touchant à une DAO « échoueront à l’exécution mais aucun gas ne sera facturé » ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). Le même jour, une alerte de sécurité de Felix Lange demandait aux mineurs d’utiliser geth 1.4.7, ou 1.4.8 sans l’option ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). Le bloc 1,800,000, miné le 2016-06-30 à 16:38 UTC, a une limite de gas de 4,712,388 ; le fork ne s’est donc pas activé ([Blockscout](https://etc.blockscout.com/block/1800000)).

La chronologie d’ethereumclassic.org indique que les mineurs « décident vite de NE PAS l’utiliser », laissant « un hard fork controversé » comme seule option restante ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). Ce fut le [[dao-fork|DAO Fork]].
