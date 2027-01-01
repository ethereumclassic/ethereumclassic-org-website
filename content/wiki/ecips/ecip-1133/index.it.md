---
title: Fork 2 (Stinger), frame transaction e aggiornamenti del protocollo
summary: Bozza di Meta ECIP per l'hard fork Stinger, che aggiunge le frame transaction e gli EIP che richiedono, così che gli account di ETC possano passare a firme post-quantistiche.
translation: machine
---

[[cody-burns]], [[diego-ll]] e [[istora-mandiri]] hanno creato ECIP-1133 il 2026-12-05. Definisce l'hard fork [[stinger]], che porta su ETC EIP-8141, le frame transaction, nella forma che Ethereum attiva in [[hegota]].

In una frame transaction la transazione è approvata dal codice dell'account stesso o da un verificatore presente nel protocollo. EIP-8141 definisce due verificatori, secp256k1 e lo schema post-quantistico leanSPHINCS. EIP-7851 permette a un account di disattivare la sua chiave ECDSA, e il passaggio è senza ritorno.

Gli altri dieci EIP sono EIP-2780, EIP-7623, EIP-7708, EIP-7778, EIP-7825, EIP-7928, EIP-7976, EIP-8037, EIP-8038 ed EIP-8246. Otto di essi vengono dall'aggiornamento Amsterdam di Ethereum, parte di [[glamsterdam]].

Il fork richiede [[ecip-1132|ECIP-1132]] ed [[ecip-1131|ECIP-1131]]. I suoi autori prevedono che cambi prima di uscire dallo stato di bozza, perché le bozze di Ethereum che segue stanno ancora cambiando. I blocchi di attivazione su Mordor e sulla mainnet sono TBD.
