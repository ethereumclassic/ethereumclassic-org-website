---
title: Codes d’état
summary: Les codes d’état FISSION, un ensemble commun de codes de résultat de smart contract sur un octet, dans le style des statuts HTTP, au statut Final comme bonne pratique d’ETC.
translation: machine
---

Brooklyn Zelenka et Boris Mann, de FISSION, ont rédigé l’ECIP-1050 en décembre 2018. Les contrats renvoient un octet d’état comme première valeur de retour. Le quartet de poids fort désigne une catégorie (générique, permission, recherche ou correspondance, négociation, disponibilité et autres) et le quartet de poids faible un motif tel que l’échec, la réussite ou l’attente, de sorte que d’autres contrats peuvent réagir sans intervention humaine et que les portefeuilles peuvent afficher des messages traduits.

Les codes coexistent avec `revert` accompagné d’un motif et n’exigent aucun changement du protocole. L’ECIP-1050 est une ECBP (bonne pratique) et son statut est Final.
