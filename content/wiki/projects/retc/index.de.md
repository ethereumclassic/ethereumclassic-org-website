---
summary: "Client in Rust für Ethereum Classic und Mordor, aufgebaut auf unverändertem Upstream-Reth, mit eigener Proof-of-Work-Synchronisierung, eigenem Mining und eigenen ETC-Regeln."
translation: machine
---

Retc betreibt Ethereum Classic und Mordor auf [Reth](https://github.com/paradigmxyz/reth), einem in Rust geschriebenen Ethereum-Client. Reth hat keinen Proof of Work, deshalb bringt Retc eine eigene Synchronisierung, Etchash-Prüfungen und Mining mit und lässt den Code von Reth unverändert. Es steht unter den Lizenzen Apache 2.0 und MIT.

Das Projekt bezeichnet es als neuen Code, der als experimentell behandelt werden sollte. Das erste Release, v0.1.0, erschien am 2026-12-31 mit Binärdateien für Linux und für Macs mit Apple-Chip. Zum Bauen aus dem Quellcode ist Rust 1.100 oder neuer nötig. Snap-Sync gibt es nicht. Ein Node spielt entweder die Chain ab dem Genesis-Block erneut ab oder startet von einem Snapshot, den das Projekt veröffentlicht, mit `retc download`.

Miner verbinden sich über `eth_getWork` und `eth_submitWork`. Die Regeln für Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) liegen auf dem Branch `forks/wasp`. Die [PQAI-Seite](/pqai/#retc) enthält die Befehle.
