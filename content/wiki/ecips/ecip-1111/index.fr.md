---
title: Marché des frais de base et redirection
summary: L’ECIP centrale d’Olympia. Elle activerait l’EIP-1559 et l’EIP-3198 sur ETC et créditerait les frais de base à une adresse de coffre fixe au lieu de les brûler.
translation: machine
---

[[cody-burns]] et [[chris-mercer]] ont créé l’ECIP-1111 le 2025-07-04, comme première des ECIP Olympia. Le blog d’ETC les a ouvertes à l’examen de la communauté le jour même.

L’ECIP adopte le marché des frais de l’EIP-1559 et l’opcode BASEFEE (0x48) de la mise à niveau [[london]] d’Ethereum. Là où Ethereum brûle les frais de base, l’ECIP-1111 les crédite à une adresse `SOVEREIGNTY_VAULT` inscrite dans la configuration de chaîne de chaque client, de sorte que changer cette adresse exige un nouveau hard fork. Le crédit a lieu à l’intérieur de la transition d’état de chaque transaction, par une écriture directe du solde, sans exécution de code de contrat. Les récompenses de bloc de la proposition [[ecip-1017]] et les pourboires de priorité versés aux mineurs restent inchangés.

Les frais de base commencent à 1 gwei au bloc du fork, et un plancher permanent distinct de 1 gwei s’applique à chaque bloc suivant. Le compte du coffre lui-même est spécifié dans la proposition [[ecip-1112]]. Les solutions de remplacement qui dirigent les frais de base vers les mineurs sont les propositions [[ecip-1116]] et [[ecip-1120]]. Les blocs d’activation sur Mordor et le mainnet sont à déterminer (TBD), et l’ECIP est un projet (Draft).
