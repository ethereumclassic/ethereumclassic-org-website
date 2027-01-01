---
title: La proposition Keccak ECIP-1049 est retirée
summary: Le 2022-05-20, Bob Summerwill a retiré l’ECIP-1049, la proposition visant à faire passer la preuve de travail d’ETC d’Etchash à Keccak-256, faute de travaux actifs et de consensus clair.
caption: Le passage à Keccak-256 est abandonné et ETC reste sur Etchash.
translation: machine
---

[[bob-summerwill]] a ouvert le 2022-05-20 une pull request pour retirer la proposition [[ecip-1049]], qui remplacerait Etchash par Keccak-256. Il a donné trois raisons : qu’« il n’y a eu aucun travail actif sur ce sujet depuis plusieurs mois », qu’« il n’y a pas de consensus clair sur l’activation de la fonctionnalité » et que « nous avons aussi manqué le coche pour effectuer une transition avant l’événement “The Merge” d’Ethereum et l’afflux attendu de hashrate vers ETC » ([PR 486](https://github.com/ethereumclassic/ECIPs/pull/486)). L’éditeur des ECIP [[r0n1n]] l’a fusionnée à 21:35 UTC. Deux minutes plus tard, r0n1n a fermé la [pull request 465](https://github.com/ethereumclassic/ECIPs/pull/465), que r0n1n avait ouverte le 2022-02-20 pour faire passer l’ECIP au statut rejeté.

[[antsankov]] et Summerwill en sont les auteurs, et elle date du 2019-01-08 ([ECIP-1049](https://ecips.ethereumclassic.org/ECIPs/ecip-1049)). Lors du Core Devs Call 22, Tsankov a cessé d’en être le porteur et Summerwill a pris la relève, avec le temps de mettre le texte en conformité avec l’ECIP-1000. Les notes de l’appel désignent « un manque documenté de consensus » comme « l’éléphant dans la pièce » ([ethereumclassic.org](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results)). Un mois plus tard, un article adressé aux mineurs Ethash indiquait qu’à travers cet appel, le réseau « signale publiquement son soutien maintenu à l’algorithme de minage ETChash pour l’avenir prévisible » ([ethereumclassic.org](https://ethereumclassic.org/blog/2022-03-18-etc-welcomes-ethash-miners)).
