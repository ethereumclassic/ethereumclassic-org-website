---
title: MESS (notation subjective exponentielle modifiée)
summary: MESS, une règle de Core-Geth de 2020 qui faisait résister les nœuds aux réorganisations profondes après les attaques d’août 2020. L’ECIP-1110 l’a désactivée au bloc de Spiral en 2024.
translation: machine
---

meowsbits a proposé MESS le 2020-09-09, après les attaques à 51 % d’août 2020. La règle repose sur un principe, cité dans l’ECIP.

> Les petites réorganisations sont normales et saines ; les grandes réorganisations sont suspectes.

Un nœud utilisant MESS compare un segment de chaîne proposé avec le sien selon la difficulté totale et le temps écoulé depuis leur ancêtre commun. Plus le segment concurrent est resté caché longtemps, plus il lui faut de difficulté supplémentaire pour que le nœud bascule vers lui. Les réorganisations de moins d’une dizaine de minutes ne sont pas concernées. Il s’agit d’une forme modifiée de l’Exponential Subjective Scoring de Vitalik Buterin, qui ne change pas les règles de consensus ; elle est donc déposée comme ECBP et n’a nécessité aucun hard fork.

MESS a fait l’objet d’une démonstration sur un réseau de test appelé messnet, puis sur Mordor. [[core-geth]] l’a activé sur le mainnet au bloc 11,380,000, atteint le 2020-10-11 ([[mess-on]]). Core-Geth était le seul client à l’implémenter. La proposition [[ecip-1110]] a désactivé MESS au bloc 19,250,000, celui du fork [[spiral]], en février 2024, et le statut de l’ECIP-1100 est passé à Replaced.
