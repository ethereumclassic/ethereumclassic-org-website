---
title: Gas Reprice
summary: "Le premier hard fork propre à ETC, au bloc 2,500,000 le 2016-10-25. Il a adopté la révision du coût en gas de l’EIP-150 pour mettre fin aux attaques de spam de 2016 sur les opcodes gourmands en E/S."
caption: Les opcodes d’E/S coûtent plus cher après le spam de 2016.
translation: machine
---

En octobre 2016, Ethereum et Ethereum Classic ont tous deux été visés par un spam de transactions qui exploitait des opcodes dont le prix était très inférieur à leur coût pour les nœuds. La synchronisation a ralenti et les transactions valides attendaient longtemps avant d’entrer dans un bloc. Ethereum a corrigé le problème avec Tangerine Whistle au bloc 2,463,000. Ethereum Classic a adopté les mêmes changements de gas de l’EIP-150 sous la forme de la proposition [[ecip-1015]], rédigée par Cody W Burns, et les a activés à son propre bloc 2,500,000 le 2016-10-25.

L’EIP-150 a augmenté le coût en gas de `EXTCODESIZE`, `EXTCODECOPY`, `BALANCE`, `SLOAD`, `CALL` et `SELFDESTRUCT`, et limité le gas qu’un appel peut transmettre à 63/64 de ce qui reste. L’ECIP couvrait aussi le travail de coordination, pour faire parvenir les versions de Classic Geth et de Parity aux pools, aux plateformes d’échange et aux portefeuilles.

Le fork s’est déroulé sans scission du réseau. C’était la première mise à niveau du protocole d’Ethereum Classic après le [[dao-fork|DAO Fork]].

L’annonce : [Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)](/blog/2016-10-17-gas-reprice-hard-fork/).
