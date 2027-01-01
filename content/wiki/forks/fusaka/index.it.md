---
summary: L'aggiornamento di Ethereum del 2025-12-03 che ha aggiunto PeerDAS, un tetto al gas per transazione e l'opcode CLZ. La bozza ECIP-1121 elenca i suoi EIP di esecuzione per ETC, senza i blob.
caption: I nodi campionano i dati dei blob invece di scaricarli tutti.
translation: machine
---

Fusaka (Fulu sul livello di consenso, Osaka sul livello di esecuzione) si è attivato su Ethereum al blocco 23,935,694 il 2025-12-03 alle 21:49 UTC. EIP-7607 ne elenca le modifiche. La principale è PeerDAS (EIP-7594), con cui i nodi campionano i dati dei blob invece di scaricarli tutti. Tra le altre ci sono un tetto al gas per transazione di 2^24 (EIP-7825), limiti e costi in gas più alti per `MODEXP` (EIP-7823, EIP-7883), un limite di 10 MiB alla dimensione dei blocchi (EIP-7934), l'opcode `CLZ` (EIP-7939) e un precompilato secp256r1 (EIP-7951).

Ethereum Classic non ha attivato Fusaka. [[ecip-1121]], una bozza (Draft) per l'aggiornamento proposto [[olympia]], elenca EIP-7825, EIP-7883, EIP-7910, EIP-7934, EIP-7935, EIP-7939 ed EIP-7951 per i client di ETC. Rinvia gli EIP sui blob, esclude EIP-7917 perché legato alla beacon chain ed esclude eth/69 (EIP-7642) perché elimina la difficoltà totale. Non fissa un blocco di attivazione.
