---
title: Résistance aux attaques à 51 % par points de contrôle
summary: La proposition d’IOHK de 2020, retirée, d’une fédération de nœuds signant des points de contrôle pour qu’une majorité du hashrate ne puisse pas annuler l’historique d’ETC situé avant eux.
translation: machine
---

Des chercheurs et des ingénieurs d’IOHK ont déposé l’ECIP-1097 le 2020-08-26, en citant les deux attaques d’août 2020. Un ensemble de nœuds de contrôle utilisant Ouroboros BFT signerait un bloc dès qu’une chaîne prolongerait le dernier point de contrôle de `k` blocs. Les clients n’accepteraient que les chaînes contenant le dernier point de contrôle et appliqueraient ensuite la règle de la chaîne la plus longue.

Le texte présentait la fédération comme temporaire, à désactiver une fois que le hashrate rendrait les attaques non rentables. IOHK a publié des spécifications détaillées et une implémentation de référence sur GitHub. Lors de l’appel des développeurs principaux du 2020-09-25, il a été relevé que le mécanisme nécessite un fork et le choix de membres d’un comité de confiance. La proposition a été retirée, et ETC a adopté la proposition [[ecip-1100]] (MESS) à la place.
