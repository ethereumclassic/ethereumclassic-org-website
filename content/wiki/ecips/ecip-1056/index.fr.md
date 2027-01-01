---
title: Mises à niveau Agharta de l’EVM et du protocole
summary: L’ECIP Meta d’Agharta, qui a apporté à ETC les opcodes de Constantinople et de Petersburg, dont CREATE2, au bloc 9,573,000 en janvier 2020.
translation: machine
---

## Ce qu’elle spécifiait

L’ECIP-1056 a été rédigée par [[meowsbits]] et [[wei-tang]] et créée le 2019-03-25. Elle activait trois propositions d’amélioration d’Ethereum : les instructions de décalage binaire (EIP-145), l’opcode `CREATE2` (EIP-1014) et l’opcode `EXTCODEHASH` (EIP-1052). À la suite de Petersburg, elle écartait le changement de décompte net du gas de `SSTORE` qu’Ethereum avait abandonné.

La spécification fixait l’activation au bloc 5,000,381 sur [[morden|Morden]], 301,243 sur [[mordor]], 1,705,549 sur [[kotti]] et 9,573,000 sur le mainnet d’ETC. Le bloc du mainnet a été miné le 2020-01-12, sous la forme du hard fork [[agharta]]. Le statut de l’ECIP est Final.
