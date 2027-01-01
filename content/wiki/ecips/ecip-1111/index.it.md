---
title: Mercato della base fee e reindirizzamento
summary: L'ECIP principale di Olympia. Attiverebbe EIP-1559 ed EIP-3198 su ETC e accrediterebbe la base fee a un indirizzo vault fisso invece di bruciarla.
translation: machine
---

[[cody-burns]] e [[chris-mercer]] hanno creato ECIP-1111 il 2025-07-04 come primo degli ECIP di Olympia. Il blog di ETC li ha aperti alla revisione della comunità lo stesso giorno.

L'ECIP adotta il mercato delle commissioni di EIP-1559 e l'opcode BASEFEE (0x48) dell'aggiornamento [[london]] di Ethereum. Dove Ethereum brucia la base fee, ECIP-1111 la accredita a un indirizzo `SOVEREIGNTY_VAULT` conservato nella configurazione della catena di ogni client, quindi per cambiare quell'indirizzo serve un altro hard fork. L'accredito avviene all'interno della transizione di stato di ogni transazione come scrittura diretta del saldo, e non viene eseguito alcun codice di contratto. Le ricompense per blocco di [[ecip-1017]] e le mance di priority fee ai miner restano invariate.

La base fee parte da 1 gwei al blocco del fork, e un distinto limite minimo permanente di 1 gwei si applica a ogni blocco successivo. L'account del vault è specificato in [[ecip-1112]]. Le alternative che destinano la base fee ai miner sono [[ecip-1116]] ed [[ecip-1120]]. I blocchi di attivazione su Mordor e sulla mainnet sono TBD, e l'ECIP è una bozza (Draft).
