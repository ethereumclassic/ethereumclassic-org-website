---
title: Mises à niveau Phoenix de l’EVM et du protocole (« correctif d’Aztlán »)
summary: Correctif d’Aztlán de 2020, rejeté, qui aurait remplacé l’EIP-2200 par l’EIP-1283 avec l’EIP-1706 et ajouté SELFBALANCE, avec une activation en même temps que l’ECIP-1061 sur le mainnet.
translation: machine
---

Bob Summerwill ([[bob-summerwill]]) a rédigé l’ECIP-1078 le 2020-01-19, après que l’implémentation de la proposition [[ecip-1061]] par Wei Tang a montré que le texte d’Aztlán ne correspondait pas à ce qui avait été convenu lors de l’appel des développeurs principaux du 2019-11-27. Au bloc du hard fork, elle désactiverait l’EIP-2200, activerait l’EIP-1283 avec l’EIP-1706 et ajouterait l’opcode SELFBALANCE de la proposition [[ecip-1080]]. Les blocs proposés étaient 976,231 sur Mordor, 2,208,203 sur Kotti et 10,500,839 sur le mainnet, le même bloc sur le mainnet qu’Aztlán.

Un appel des développeurs principaux, le 2020-02-05, l’a examinée comme la solution la plus probable. Après que les activations sur les testnets ont révélé des incohérences entre clients, l’appel du 2020-02-26 a préféré un hard fork entièrement nouveau, et l’ECIP-1078 a été rejetée au profit de Phoenix ([[ecip-1088]]).
