---
title: Spiral
summary: "La mise à niveau d’ETC de 2024, qui a apporté les changements de l’EVM de Shanghai, dont PUSH0, au bloc 19,250,000. MESS a été désactivé au même bloc."
caption: Les changements de Shanghai. MESS se désactive.
translation: machine
---

Spiral a apporté à Ethereum Classic des fonctionnalités de la mise à niveau Shanghai d’Ethereum, pour rester compatible avec Ethereum.

L’annonce : [Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/).

Spiral s’est activée au bloc 19,250,000, miné le 2024-02-05 à 01:37 UTC, après des tests sur Mordor à partir du bloc 9,957,000. La proposition [[ecip-1109]] inclut l’EIP-3651 (COINBASE « chaud »), l’EIP-3855 (PUSH0), l’EIP-3860 (limite et mesure du gas de l’initcode) et l’EIP-6049 (avis de dépréciation de SELFDESTRUCT). Elle laisse de côté l’EIP-4399, si bien que l’opcode 0x44 renvoie toujours la difficulté du bloc sur ETC, et l’EIP-4895, puisqu’ETC n’a pas de validateurs. La proposition [[ecip-1110]] a fixé le même bloc pour désactiver MESS, voir [[mess-off]].
