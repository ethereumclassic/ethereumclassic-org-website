---
summary: "Plugin, das den Client Nethermind um das ETC-Mainnet (Chain 61) und Mordor erweitert, gestartet mit --config classic."
translation: machine
---

Netc ist das Nethermind-ETC-Plugin. Es bringt [Nethermind](https://github.com/NethermindEth/nethermind), einem in C# geschriebenen Ethereum-Client, die Regeln von Ethereum Classic und Mordor bei. Jedes Release erscheint als Plugin allein und als Paket mit Nethermind für Linux, macOS und Windows.

Version v2.3.0.2 erschien am 2026-12-09 und baut auf Nethermind 2.3.0 auf. Sie behebt zwei Konsensfehler im ETC-Mainnet, und die Versionshinweise empfehlen das Upgrade für jeden Mainnet-Node. Die Konfigurationen `classic` und `mordor` verwenden Snap-Sync und stellen JSON-RPC auf 127.0.0.1:8545 bereit.

Miner verbinden sich über `eth_getWork` und `eth_submitWork`. Die Regeln für Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) liegen auf dem Branch `forks/wasp` und sind noch in keinem Release. Die [PQAI-Seite](/pqai/#nethermind-etc-plugin) enthält die Befehle.
