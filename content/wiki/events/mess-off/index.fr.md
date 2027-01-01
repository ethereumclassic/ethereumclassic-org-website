---
title: MESS se désactive
summary: L’ECIP-1110 désactive la pénalité de réorganisation au bloc Spiral, au motif qu’ETC détient désormais environ 85 % du hashrate capable de le miner.
aliases: [Désactivation de MESS]
translation: machine
---

[[ecip-1110]] a désactivé MESS ([[ecip-1100]]) dans Core-Geth au bloc 19,250,000, le bloc d’activation de [[spiral]], miné à 01:37 UTC le 2024-02-05 ([Blockscout](https://etc.blockscout.com/block/19250000)). Core-Geth v1.12.17 portait ce changement. Sur le testnet Mordor, il a pris effet au bloc 10,400,000.

L’ECIP soutient que MESS était une solution provisoire face au hashrate en preuve de travail bien plus important d’Ethereum, une menace qui a disparu quand Ethereum est passé à la preuve d’enjeu en 2022. Elle estime qu’ETC détient désormais « environ 85 % de l’offre apparente de hashrate » et indique que les coûts liés au maintien de MESS, notamment l’exposition aux attaques par bifurcation et le travail supplémentaire pour fusionner le code en amont, « dépassent désormais les risques qu’il était censé atténuer » ([ECIP-1110](https://ecips.ethereumclassic.org/ECIPs/ecip-1110)).
