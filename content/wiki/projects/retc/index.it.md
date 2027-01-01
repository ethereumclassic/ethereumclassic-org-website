---
summary: Client in Rust per Ethereum Classic e Mordor, costruito su Reth upstream non modificato, con sincronizzazione Proof of Work, mining e regole ETC propri.
translation: machine
---

Retc esegue Ethereum Classic e Mordor su [Reth](https://github.com/paradigmxyz/reth), un client Ethereum scritto in Rust. Reth non ha la Proof of Work, quindi Retc porta con sé la propria sincronizzazione, le verifiche Etchash e il mining e lascia invariato il codice di Reth. È distribuito con licenze Apache 2.0 e MIT.

Il progetto lo definisce codice nuovo da considerare sperimentale. La prima versione, v0.1.0, è uscita il 2026-12-31 con binari per Linux e per i Mac con chip Apple. Per compilarlo dal sorgente serve Rust 1.100 o successivo. Non ha la snap sync. Un nodo riesegue la catena dalla genesi oppure parte da uno snapshot che il progetto pubblica, con `retc download`.

I miner si connettono tramite `eth_getWork` ed `eth_submitWork`. Le regole per Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) sono sul branch `forks/wasp`. La [pagina PQAI](/pqai/#retc) riporta i comandi.
