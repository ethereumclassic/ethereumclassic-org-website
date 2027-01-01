---
title: Allineamento delle specifiche dei client di esecuzione (hard fork Olympia)
summary: Una bozza che elenca gli EIP del livello di esecuzione di Cancun, Prague e Osaka che i client di ETC adotterebbero, escludendo le modifiche su mercato delle commissioni, blob e Proof of Stake.
translation: machine
---

ECIP-1121 è stato creato il 2025-12-14 con autore “Ethereum Classic Community”. Si definisce il complemento, sul livello di esecuzione, dell'insieme di opzioni di Olympia, gli ECIP da 1111 a 1120.

Elenca EIP degli aggiornamenti [[cancun]], [[prague]] e [[fusaka]] di Ethereum che non richiedono né Proof of Stake né blob. Tra questi ci sono il transient storage (EIP-1153), MCOPY (EIP-5656), la modifica a SELFDESTRUCT di EIP-6780, le precompilazioni BLS12-381 e secp256r1 (EIP-2537, EIP-7951), le transazioni set-code (EIP-7702), gli hash dei blocchi storici nello stato (EIP-2935), l'opcode CLZ (EIP-7939) e il metodo RPC eth_config (EIP-7910). Gli EIP sui blob come EIP-4844 sono rinviati, quelli sulla beacon chain sono omessi, ed EIP-1559 ed EIP-3198 sono lasciati agli ECIP sul mercato delle commissioni.

Il post del 2026-03-30 sul mercato delle commissioni nel blog di ETC lo descrive come “broadly non-controversial” (in larga parte non controverso) e in grado di procedere separatamente dal dibattito sulla tesoreria. I blocchi di attivazione sono TBD, ed è una bozza (Draft). [[ecip-1130]] copre un ambito simile con un insieme più ristretto.
