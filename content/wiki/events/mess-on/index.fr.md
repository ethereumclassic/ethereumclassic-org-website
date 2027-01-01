---
title: MESS s’active
caption: Les clients résistent aux réorganisations profondes après 2020.
summary: Les nœuds Core-Geth du mainnet ETC commencent à appliquer MESS (ECBP-1100) au bloc 11,380,000, une règle côté client qui résiste aux réorganisations profondes après les attaques d’août 2020.
translation: machine
---

MESS (Modified Exponential Subjective Scoring) est spécifié dans la proposition [[ecip-1100]], créée le 2020-09-09. Il s’agit d’une règle côté client, et non d’un hard fork. Un nœud exige d’un segment de chaîne concurrent une difficulté totale supérieure à celle de son propre segment, selon un ratio qui croît avec le temps écoulé depuis l’ancêtre commun, d’environ 1 pour de courts mini-forks jusqu’à 31 fois pour des segments vieux d’environ sept heures. Les blocs rejetés sont conservés sous forme de chaîne latérale, de sorte qu’une chaîne plus lourde peut encore l’emporter plus tard.

[[core-geth]] l’a activé au bloc 11,380,000, miné le 2020-10-11 à 06:42 UTC, après des tests sur Mordor à partir du bloc 2,380,000. La règle faisait suite aux trois attaques à 51 % d’août 2020 ([[attack-2020-08-a]], [[attack-2020-08-b]], [[attack-2020-08-c]]).

[[ecip-1110]] a désactivé MESS par défaut au bloc 19,250,000, le même bloc que la mise à niveau [[spiral]] en 2024.
