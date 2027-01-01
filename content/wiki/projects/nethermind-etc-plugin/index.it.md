---
summary: Plugin che aggiunge al client Nethermind il supporto per la mainnet di ETC (chain 61) e per Mordor, da eseguire con --config classic.
translation: machine
---

Netc è il Nethermind ETC Plugin. Insegna a [Nethermind](https://github.com/NethermindEth/nethermind), un client Ethereum scritto in C#, le regole di Ethereum Classic e Mordor. Ogni versione è disponibile come solo plugin e come pacchetto con Nethermind per Linux, macOS e Windows.

La versione v2.3.0.2 è uscita il 2026-12-09, basata su Nethermind 2.3.0. Corregge due errori di consenso sulla mainnet di ETC, e le sue note raccomandano l'aggiornamento per ogni nodo della mainnet. Le configurazioni `classic` e `mordor` usano la snap sync e servono JSON-RPC su 127.0.0.1:8545.

I miner si connettono tramite `eth_getWork` ed `eth_submitWork`. Le regole per Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) sono sul branch `forks/wasp` e non sono ancora in alcuna versione. La [pagina PQAI](/pqai/#nethermind-etc-plugin) riporta i comandi.
