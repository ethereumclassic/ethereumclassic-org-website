---
title: Désactiver MESS (notation subjective exponentielle modifiée)
summary: A désactivé par défaut MESS (ECBP-1100) dans Core-Geth au bloc 19,250,000, celui du fork Spiral, après le passage d’Ethereum à la preuve d’enjeu.
translation: machine
---

[[meowsbits]] a rédigé l’ECIP-1110 le 2023-09-17. MESS ([[ecip-1100]]) avait été ajouté en 2020 comme protection temporaire contre les réorganisations profondes, à une époque où le hashrate Ethash bien plus important d’Ethereum pouvait être dirigé contre ETC. L’ECIP soutient qu’une fois Ethereum passé à la preuve d’enjeu en septembre 2022, ETC détenait environ 85 % du hashrate compatible restant, de sorte que le coût du maintien d’une règle subjective de sélection de chaîne l’emportait sur le risque qu’elle couvrait.

MESS a été désactivé par défaut au bloc 19,250,000 sur le mainnet, en même temps que [[spiral]], et au bloc 10,400,000 sur Mordor. [[core-geth]] v1.12.17 intègre le changement avec une option de contournement, `--override.ecbp1100-deactivate`. Core-Geth était le seul client à implémenter MESS, aucun autre client n’a donc eu besoin de changements. L’ECIP-1100 est marquée Replaced par cette ECIP, qui est au statut Active.
