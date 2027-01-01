---
title: Remplacer l’algorithme de preuve de travail d’ETC par Keccak256
summary: Proposait de remplacer la preuve de travail Etchash d’ETC par Keccak-256 sans DAG. Débattue à partir de 2019, retirée le 2022-05-20 faute de consensus.
translation: machine
---

Alexander Tsankov a ouvert l’ECIP-1049 en janvier 2019, après les attaques à 51 % de ce mois-là. Bob Summerwill figure comme coauteur. Elle remplacerait Ethash, devenu ensuite Etchash, par Keccak-256 sans DAG. Le texte soutient qu’un algorithme distinct créerait une base de minage propre à ETC, qu’il serait plus difficile de mobiliser de la puissance de hachage louée venant d’Ethereum, et que les contrats pourraient vérifier les en-têtes de bloc avec le `keccak256` dont ils disposent déjà.

La proposition a suscité des années de débat, dont un [appel des développeurs principaux le 2022-02-23](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results). Bob Summerwill l’a retirée dans la [PR 486](https://github.com/ethereumclassic/ECIPs/pull/486), fusionnée le 2022-05-20, en invoquant l’absence de travaux en cours, l’absence de consensus clair et la fenêtre manquée avant le passage d’Ethereum à la preuve d’enjeu. La proposition [[ecip-1095]], une variante SHA3-256 standard de 2020, désigne l’ECIP-1049 comme la proposition qui la remplace.
