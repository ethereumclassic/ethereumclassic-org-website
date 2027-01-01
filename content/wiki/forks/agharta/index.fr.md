---
title: Agharta
summary: "La mise à niveau d’ETC du 2020-01-12, au bloc 9,573,000, qui a ajouté les opcodes CREATE2, EXTCODEHASH et de décalage bit à bit de Constantinople, sans le changement de SSTORE de l’EIP-1283."
caption: Les changements de Constantinople, CREATE2 compris.
translation: machine
---

Agharta a apporté à Ethereum Classic les opcodes de l’EVM issus de la mise à niveau Constantinople d’Ethereum. Elle s’est activée au bloc 9,573,000 le 2020-01-12, comme le prévoit la proposition [[ecip-1056]] de meowsbits et Wei Tang.

Elle a activé trois EIP. L’EIP-145 ajoute des instructions de décalage bit à bit, l’EIP-1014 ajoute l’opcode `CREATE2` et l’EIP-1052 ajoute `EXTCODEHASH`. Elle intégrait aussi le changement Petersburg d’Ethereum, qui a abandonné le calcul du gas net de `SSTORE` de l’EIP-1283 après la découverte d’un problème de réentrance.

Les testnets sont passés en premier. [[morden|Morden Classic]] a basculé au bloc 5,000,381 le 2019-11-13, Mordor au bloc 301,243 le 2019-11-20 et Kotti au bloc 1,705,549 le 2019-12-11.

L’annonce : [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
