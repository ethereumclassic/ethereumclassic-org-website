---
title: Marché des frais de base avec récompenses pour les mineurs
summary: Un marché des frais EIP-1559 pour ETC qui verse les frais de base aux mineurs sur les blocs suivants, sans destruction, sans trésorerie et sans smart contracts.
translation: machine
---

[[istora-mandiri]] et [[diego-ll]] ont créé l’ECIP-1120 le 2025-12-04, et elle a été fusionnée dans le dépôt des ECIP comme projet (Draft) le 2026-01-12 par la [pull request 547](https://github.com/ethereumclassic/ECIPs/pull/547). Elle adopte le marché des frais de base de l’EIP-1559 issu de [[london]], avec des transactions de type 2 facultatives et l’opcode BASEFEE, tandis que les transactions legacy continuent de fonctionner.

Au lieu de brûler les frais de base, chaque bloc verse à son mineur une part des frais de base collectés sur une fenêtre de blocs antérieurs. C’est une forme du lissage que Tim Roughgarden décrit dans son analyse de l’EIP-1559. Les mineurs reçoivent toujours la subvention de bloc de la proposition [[ecip-1017]] et les frais de priorité.

Les paramètres provisoires sont une cible de gas de 8,000,000, des frais de base initiaux de 1 gwei, un multiplicateur d’élasticité de 4 (un plafond de gas de 32,000,000) et une fenêtre de 64 blocs avec une distribution uniforme. L’ECIP indique que ces valeurs doivent être implémentées dans les clients et testées avant d’être définitives, et les recherches sont suivies sur [ecip1120.dev](https://ecip1120.dev). Elle est présentée comme une solution de remplacement au modèle de trésorerie de la proposition [[ecip-1111]].
