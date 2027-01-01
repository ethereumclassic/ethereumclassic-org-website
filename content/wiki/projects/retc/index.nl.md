---
summary: "Rust-client voor Ethereum Classic en Mordor, gebouwd op ongewijzigde upstream-Reth met eigen Proof-of-Work-synchronisatie, mining en ETC-regels."
translation: machine
---

Retc draait Ethereum Classic en Mordor op [Reth](https://github.com/paradigmxyz/reth), een in Rust geschreven Ethereum-client. Reth heeft geen Proof of Work, dus Retc brengt eigen synchronisatie, Etchash-controles en mining mee en laat de code van Reth ongewijzigd. De client wordt aangeboden onder de Apache 2.0- en MIT-licenties.

Het project noemt het nieuwe code die als experimenteel moet worden beschouwd. De eerste release, v0.1.0, verscheen op 2026-12-31 met binaries voor Linux en voor Macs met een Apple-chip. Bouwen vanuit de broncode vereist Rust 1.100 of nieuwer. Er is geen snap sync. Een node speelt de keten opnieuw af vanaf genesis of start vanaf een snapshot die het project publiceert, met `retc download`.

Miners maken verbinding via `eth_getWork` en `eth_submitWork`. De regels voor Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) staan op de branch `forks/wasp`. De [PQAI-pagina](/pqai/#retc) bevat de commando's.
