---
title: Testnet Astor
summary: "Un testnet expérimental pour la preuve de travail Keccak-256, le changement de minage proposé par l’ECIP-1049, avec le chain ID 212 dans Hyperledger Besu de 2021 jusqu’à son abandon par Besu en 2023."
translation: machine
---

Astor était un testnet de minage avec Keccak-256 (SHA3) à la place d’Ethash, le changement prévu par la proposition [[ecip-1049]]. L’[article de lancement de Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) le cite parmi les testnets d’ETC de 2019.

> Genesis de 2019, preuve de travail SHA3, aucune prise en charge par les clients, testnet expérimental

Hyperledger Besu a ajouté une configuration Astor le 2021-03-14, avec le chain ID 212 et l’ECIP-1049 active dès le bloc de genèse ([PR 2017 de Besu](https://github.com/besu-eth/besu/pull/2017)). Une pull request de Core-Geth pour le minage Keccak contenait une configuration Astor avec le network ID et le chain ID 212, et a été fermée sans être fusionnée ([PR 369 de Core-Geth](https://github.com/etclabscore/core-geth/pull/369)). Les notes de l’appel des développeurs principaux du 2022-02-23 décrivent ainsi l’état des travaux.

> La prise en charge d’Astor est déjà intégrée dans Besu. Il existe une pull request pour core-Geth (et des blocs ont été minés avec succès sur Astor), mais une réarchitecture est nécessaire pour la rendre assez propre pour être intégrée.

Besu a retiré Astor en même temps que Ropsten, Kiln et Shandong dans la version 23.1.0, fusionnée le 2023-01-02. Son journal des modifications les qualifie de réseaux dépréciés qui nécessitent désormais un fichier genesis fourni par l’utilisateur ([PR 4869 de Besu](https://github.com/besu-eth/besu/pull/4869)). L’ECIP-1049 a été retirée le 2022-05-20 sans avoir atteint le mainnet, et le registre ethereum-lists attribue désormais le chain ID 212 à un réseau sans rapport ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
