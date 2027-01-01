---
title: Mises à niveau Mystique de l’EVM et du protocole
summary: La spécification du hard fork Mystique, qui a apporté à ETC les changements London d’Ethereum au bloc 14,525,000 en février 2022, sans la destruction des frais de l’EIP-1559.
translation: machine
---

Cody Burns a rédigé l’ECIP-1104 le 2021-07-28. De London, elle reprend l’EIP-3529, qui supprime le remboursement de gas de SELFDESTRUCT et réduit les remboursements de SSTORE, et l’EIP-3541, qui rejette les nouveaux contrats dont le code commence par l’octet 0xEF.

Elle écarte l’EIP-1559 et l’opcode BASEFEE (EIP-3198), car des frais de base brûlés sont contraires à la politique monétaire de la proposition [[ecip-1017]]. Elle écarte aussi le report de la bombe de difficulté de l’EIP-3554, puisqu’ETC avait déjà retiré la bombe. Les blocs d’activation étaient 5,520,000 sur Mordor, 5,578,000 sur Kotti et 14,525,000 sur le mainnet, où [[mystique]] a été activé le 2022-02-12. L’ECIP cite Core-Geth et Hyperledger Besu comme clients l’implémentant. Le statut de l’ECIP est Final.
