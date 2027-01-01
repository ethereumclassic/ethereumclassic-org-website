---
title: La Core Devs Call 14 manda MESS in fase di test
summary: Il 2020-09-25 la Core Devs Call 14 ha portato ECBP-1100 (MESS) allo stato attivo con un blocco di test su Mordor, mentre PirlGuard e VeriBlock sono stati saltati e si è discusso di merged mining con Bitcoin e di checkpointing.
aliases: [Core Devs Call 14]
caption: MESS va su Mordor dopo settimane di call sulla difesa dagli attacchi.
translation: machine
---

Dopo gli attacchi dell'agosto 2020 (tra cui [[attack-2020-08-c]]) i core developer hanno tenuto una serie di call. Una call sulla tesoreria del 2020-08-13 aveva all'ordine del giorno la proposta di tesoreria di IOHK ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-08-13-core-devs-call-treasury-discussions-initial/)). Le call del 2020-08-20 e del 2020-08-28 hanno affrontato modifiche all'algoritmo di mining e altre proposte contro l'attacco del 51%. Il 2020-08-28 RandomX è stato respinto, le proposte Keccak256 e SHA3 sono passate in last call e il checkpointing ([[ecip-1097]]) è stato saltato perché IOHK non ha partecipato ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/333)). [[etc-labs]] ha presentato un proprio piano basato sul mining difensivo e su un “sistema di arbitrato della finalità” chiamato Permapoint ([The Block](https://www.theblock.co/news/business/2020-08-20-etc-labs-strategy-51-pct-attacks-75437)).

La Call 14 si è tenuta alle 16:00 UTC del 2020-09-25. [[talha-cross]] ha pubblicato gli appunti.

> ECBP 1100 è stato dimostrato sulla testnet “messnet”, passa ad “active” con un numero di blocco di mordor per i test, la decisione sulla mainnet dipende dai progressi sulla testnet, ancora nessun numero di blocco per la mainnet

PirlGuard ([[ecip-1092]]) “è stato saltato, nessuno ha parlato a suo favore”. VeriBlock ([[ecip-1094]]) è stato rimandato fino a una presentazione la settimana successiva. Si è discusso del merged mining con Bitcoin ([[ecip-1096]]). Il checkpointing “richiede un hardfork oppure, facoltativamente, un soft fork, dovremmo scegliere parti fidate per il comitato” ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions/)). [[ecip-1099]] è rimasto in last call con nuovi numeri di blocco ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/362)). MESS è arrivato sulla mainnet il 2020-10-11 ([[mess-on]]).
