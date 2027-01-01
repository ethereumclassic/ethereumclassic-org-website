---
title: L'aggiornamento Aztlán viene abbandonato
summary: Il 2020-02-26 una call dei core developer ha deciso di respingere Aztlán, la sua correzione Phoenix e una patch per le testnet, dopo che i problemi di EIP-2200 avevano lasciato entrambe le testnet guaste, e di riscrivere Phoenix da zero.
caption: I bug di EIP-2200 affondano Aztlán e Phoenix riparte da zero.
translation: machine
---

Aztlán ([[ecip-1061]]) ha portato su ETC EIP-2200 senza EIP-1884 ed è entrato in funzione sulle testnet [[mordor|Mordor]] e [[kotti|Kotti]]. Poi le correzioni si sono accumulate. Il 2020-02-20 [[meowsbits]] ha ricostruito la catena degli eventi. [[ecip-1078]] sostituiva EIP-2200 con EIP-1283 ed EIP-1706, Greg riteneva che EIP-2200 fosse implementato in modo errato in go-ethereum, Multi-Geth e Parity, i client sono stati corretti e la correzione “avrebbe rotto Kotti e Mordor”, così [[ecip-1086]] ha proposto un'eccezione per le testnet ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)).

> Quindi ora nessuno sa con certezza che cosa EIP2200 dovesse effettivamente fare

Il 2020-02-21 [[talha-cross]] ha aperto una pull request per respingere tutte e tre le proposte “per timori di sicurezza e stabilità e per passare a scrivere da zero una proposta phoenix” ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). La call si è tenuta su Discord alle 13:00 UTC del 2020-02-26 ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)). Il verbale registra “un accordo generale sul respingere aztlan (1061), phoenix fix (1078) e testnet fix (1086)”, un consenso di massima sul portare [[ecip-1088]] in last call e le testnet che “tornano alla catena agharta” ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)). [[yaz-khoury]] ha integrato il rigetto alle 15:16 UTC ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). In seguito il nuovo fork [[phoenix]] è stato fissato al blocco 10.500.839 della mainnet ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)).
