---
title: Mercato della base fee con ricompense ai miner
summary: Un mercato delle commissioni EIP-1559 per ETC che paga la base fee ai miner nel corso dei blocchi successivi, senza distruzione, tesoreria né smart contract.
translation: machine
---

[[istora-mandiri]] e [[diego-ll]] hanno creato ECIP-1120 il 2025-12-04, ed è stato unito al repository degli ECIP come bozza (Draft) il 2026-01-12 tramite la [pull request 547](https://github.com/ethereumclassic/ECIPs/pull/547). Adotta il mercato della base fee di EIP-1559 da [[london]], con transazioni di tipo 2 facoltative e l'opcode BASEFEE, mentre le transazioni legacy continuano a funzionare.

Invece di bruciare la base fee, ogni blocco paga al proprio miner una quota delle base fee raccolte in una finestra di blocchi precedenti. È una forma dello smoothing che Tim Roughgarden descrive nella sua analisi di EIP-1559. I miner continuano a ricevere il sussidio di blocco di [[ecip-1017]] e le priority fee.

I parametri provvisori sono un obiettivo di gas di 8,000,000, una base fee iniziale di 1 gwei, un moltiplicatore di elasticità di 4 (un tetto di gas di 32,000,000) e una finestra di 64 blocchi con distribuzione uniforme. L'ECIP afferma che questi valori richiedono l'implementazione nei client e dei test prima di essere definitivi, e la ricerca è seguita su [ecip1120.dev](https://ecip1120.dev). È presentato come alternativa al modello di tesoreria di [[ecip-1111]].
