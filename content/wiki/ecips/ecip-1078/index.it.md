---
title: Aggiornamenti EVM e di protocollo Phoenix (“correzione di Aztlán”)
summary: Patch di Aztlán del 2020, respinta, che sostituirebbe EIP-2200 con EIP-1283 insieme a EIP-1706 e aggiungerebbe SELFBALANCE, con attivazione insieme a ECIP-1061 sulla mainnet.
translation: machine
---

Bob Summerwill ([[bob-summerwill]]) ha scritto ECIP-1078 il 2020-01-19, dopo che l'implementazione di [[ecip-1061]] realizzata da Wei Tang aveva rivelato che il testo di Aztlán non corrispondeva a quanto concordato nella call degli sviluppatori core del 2019-11-27. Al blocco dell'hard fork disabiliterebbe EIP-2200, abiliterebbe EIP-1283 con EIP-1706 e aggiungerebbe l'opcode SELFBALANCE di [[ecip-1080]]. I blocchi proposti erano 976,231 su Mordor, 2,208,203 su Kotti e 10,500,839 sulla mainnet, lo stesso blocco della mainnet di Aztlán.

Una call degli sviluppatori core del 2020-02-05 lo ha discusso come la correzione più probabile. Dopo che le attivazioni sulle testnet avevano messo in luce incoerenze tra i client, la call del 2020-02-26 ha scelto invece un nuovo hard fork, ed ECIP-1078 è stato respinto in favore di Phoenix ([[ecip-1088]]).
