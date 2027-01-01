---
title: Spécification des arrondis de la politique monétaire
summary: Fixe la manière dont les clients arrondissent les récompenses de bloc et d’oncle de l’ECIP-1017 à partir de l’ère 2, pour que chaque client verse le même montant et que la chaîne ne se scinde pas.
translation: machine
---

meowsbits, d’ETCDEV, a rédigé l’ECIP-1039 en novembre 2017, après que des équipes de clients ont constaté que le texte de la politique monétaire de la proposition [[ecip-1017]] pouvait se lire de plusieurs façons ([issue 352 de go-ethereum](https://github.com/ethereumproject/go-ethereum/issues/352), [issue 6523 de Parity](https://github.com/paritytech/parity/issues/6523)).

Les règles arrondissent vers le bas la récompense de bloc de l’ère en une seule fois, sous la forme `eraBlockReward * 4^era / 5^era`, au lieu d’arrondir après chaque ère. Les récompenses d’inclusion d’oncles valent 1/32 de la récompense du gagnant déjà arrondie, avec un arrondi par oncle. Le texte montre qu’un arrondi itératif divergerait pour la première fois à l’ère 22.

Elle s’applique à partir de l’ère 2, qui a commencé au bloc 5,000,000 avec la mise à niveau [[gotham]] le 2017-12-11. Son statut est Final.
