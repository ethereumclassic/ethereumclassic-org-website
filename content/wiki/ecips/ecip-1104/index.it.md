---
title: Aggiornamenti EVM e di protocollo Mystique
summary: La specifica dell'hard fork Mystique, che ha portato su ETC le modifiche London di Ethereum al blocco 14,525,000 nel febbraio 2022 senza la distruzione delle commissioni di EIP-1559.
translation: machine
---

Cody Burns ha scritto ECIP-1104 il 2021-07-28. Da London prende EIP-3529, che rimuove il rimborso di gas di SELFDESTRUCT e riduce i rimborsi di SSTORE, ed EIP-3541, che rifiuta i nuovi contratti il cui codice inizia con il byte 0xEF.

Esclude EIP-1559 e l'opcode BASEFEE (EIP-3198) perché una base fee bruciata è in contrasto con la politica monetaria di [[ecip-1017]]. Esclude anche il rinvio della bomba della difficoltà di EIP-3554, poiché ETC aveva già rimosso la bomba. I blocchi di attivazione erano 5,520,000 su Mordor, 5,578,000 su Kotti e 14,525,000 sulla mainnet, dove [[mystique]] si è attivato il 2022-02-12. L'ECIP indica Core-Geth e Hyperledger Besu come client che lo implementano. L'ECIP è Final.
