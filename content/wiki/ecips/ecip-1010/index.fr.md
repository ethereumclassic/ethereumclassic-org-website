---
title: Retarder l’explosion de la bombe de difficulté
summary: A mis en pause la bombe de difficulté entre les blocs 3,000,000 et 5,000,000. Activée lors du fork Die Hard le 2017-01-13, puis remplacée par sa suppression complète.
translation: machine
---

Rédigée par [[igor-artamonov]] et créée le 2016-09-13, l’ECIP-1010 a gelé le terme exponentiel de la formule de difficulté à sa valeur du bloc 3,000,000 (2^28) jusqu’au bloc 5,000,000. Ensuite, la bombe devait recommencer à croître, décalée de 20 paliers de 100,000 blocs. L’objectif affiché était de donner aux développeurs environ un an pour régler la politique monétaire, la protection contre le rejeu et d’autres changements avant de retirer la bombe en dernière étape.

Le changement est entré en vigueur avec le fork [[die-hard]] au bloc 3,000,000 le 2017-01-13, en même temps que la protection contre le rejeu de l’EIP-155 et le nouveau tarif de l’opcode EXP de l’EIP-160. La bombe a été définitivement supprimée au bloc 5,900,000 par la proposition [[ecip-1041]] lors du fork [[defuse-difficulty-bomb]].
