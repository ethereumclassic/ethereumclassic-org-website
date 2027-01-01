---
title: Guide du matériel de minage
summary: Le matériel pour miner l’ETC avec Etchash, la variante ECIP-1099 d’Ethash, avec la mémoire des GPU et le DAG, et les ASIC compatibles Etchash.
translation: machine
---

Ethereum Classic se mine avec le matériel et les logiciels qui minaient Ethereum jusqu’à son passage à la preuve d’enjeu le 2022-09-15. Pour commencer, dirigez-les vers un [pool de minage](/mining-pools/) qui prend en charge Ethereum Classic.

## Etchash

L’algorithme de minage d’Ethereum Classic est l’Ethash d’Ethereum avec une petite modification. Fin 2020, lors de la [mise à niveau Thanos](/blog/2020-11-27-thanos-hard-fork-upgrade/), ETC a appliqué [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), qui a transformé Ethash en ce qu’on appelle désormais Etchash.

Le DAG est l’ensemble de données qu’un mineur garde en mémoire, et il grossit avec la chaîne. En 2020, le DAG d’Ethereum a dépassé 4 GB, et les GPU dotés de 4 GB de mémoire ne pouvaient plus miner l’ETH. Ethereum Classic a fait ce changement pour que ces cartes puissent continuer à miner l’ETC pendant quelques années.

## Matériel nécessaire

Deux grands types de matériel permettent de miner Ethereum Classic de façon rentable.

### GPU

Les meilleures cartes graphiques pour miner Ethereum Classic sont celles qui consomment le moins d’énergie pour leur hashrate. Une carte doit aussi avoir plus de mémoire que la taille du DAG, qui atteignait 4.34 GB le 2026-10-27, si bien que les cartes de 4 GB ne fonctionnent plus. Avant de choisir un GPU, cherchez des tests consacrés au minage d’Etchash. Vous pouvez chercher en ligne « Best GPUs for mining Ethereum Classic in [année en cours] » pour des suggestions, et consulter [[whattomine|WhatToMine]] ([liste des cryptomonnaies minables au GPU](https://whattomine.com/coins?e4g=true)) pour plus d’informations.

### ASIC

Les ASIC, ou Application Specific Integrated Circuits, sont des puces fabriquées spécialement, comme leur nom l’indique, pour miner un seul algorithme. Au départ, à cause des exigences en mémoire du DAG, Ethash résistait assez bien aux ASIC, mais avec le temps, comme pour tous les algorithmes rentables, l’incitation à concevoir des ASIC pour Ethash est devenue forte, et ils sont arrivés sur le marché.

Une gamme de mineurs ASIC pour Ethereum Classic est disponible. Cherchez en ligne « Ethash ASIC Miners » et vérifiez dans la fiche technique du fabricant que le modèle prend en charge Etchash.

## Assistance

Pour obtenir de l’aide et des conseils d’autres mineurs de la communauté ETC, rendez-vous sur le canal #mining du [Discord](/channels/).

## Taille du DAG en 2026

[[ecip-1099]] a doublé la durée d’époque, de 30,000 à 60,000 blocs, au bloc 11,700,000 lors de la mise à niveau [[thanos]], ce qui a divisé le DAG par deux et ralenti sa croissance. La proposition prévoyait que les cartes de 4 GB pourraient miner trois ans de plus. Le 2026-10-27, [minerstat](https://minerstat.com/dag-size-calculator) situait le DAG Etchash à 4.34 GB à l’époque 427. Selon son estimation, le DAG dépassera 6 GB le 2032-04-09.
