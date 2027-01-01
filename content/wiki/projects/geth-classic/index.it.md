---
summary: Client ETC in Go di Diego LL che segue go-ethereum upstream e aggiunge il supporto nativo per la mainnet di ETC (--classic) e per Mordor.
translation: machine
---

Getc, abbreviazione di Go Ethereum Classic, è un fork di [go-ethereum](https://github.com/ethereum/go-ethereum) che ne segue le versioni correnti e aggiunge le regole di Ethereum Classic e Mordor. Lo mantiene [[diego-ll]], che mantiene anche [[core-geth]], basato su un go-ethereum più vecchio. Le versioni di Classic Geth dal 2016 al 2019 provenivano da un fork precedente e separato.

La versione v1.17.12-etc.1 è uscita il 2026-12-23 per Linux, macOS e Windows. Quando mina punta a un limite di gas per blocco di 8 milioni e aggiunge l'API `trace_`. Le regole di consenso non sono cambiate.

Apre senza una nuova sincronizzazione una directory dati creata da Core-Geth con le impostazioni predefinite, ma al primo avvio riscrive le impostazioni salvate, quindi prima fai una copia di backup della directory. Imposta `--datadir`, perché la cartella predefinita è quella usata dal normale Geth. Le regole per Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) sono sul branch `forks/wasp` e non sono ancora in alcuna versione. La [pagina PQAI](/pqai/#geth-classic) riporta i comandi.
