---
summary: Go-Client für Ethereum Classic und das Testnet Mordor, ein Downstream von go-ethereum, der Upstream-Releases übernimmt, gepflegt von Diego LL.
translation: machine
---

Core-Geth ist ein Downstream von [go-ethereum](https://github.com/ethereum/go-ethereum), der RPC, CLI und Speicherlayout des Upstreams beibehält und Konfigurationen für Ethereum Classic, das Testnet Mordor und andere Proof-of-Work-Chains hinzufügt. Ethereum Classic Core kündigte es am 2020-03-05 als Distribution von go-ethereum an. Am 2020-05-21 veröffentlichte ETC Labs Core eine Anleitung für Node-Betreiber, die von Parity zu Core-Geth wechseln.

Die [[etc-cooperative]] gab am 2021-12-22 bekannt, dass sie die Entwicklung von Core-Geth finanziert. [[diego-ll]] pflegt den Client heute. Releases erscheinen im Repository `etclabscore/core-geth` unter der LGPL-3.0, mit Builds für Linux, macOS, Windows und mehrere ARM-Ziele. Das neueste Release zum Zeitpunkt des Schreibens ist v1.12.23 vom 2026-08-14, das die verzögerte Dekodierung von p2p-Nachrichten aus go-ethereum zurückportiert.

Der Client synchronisiert im Snap- oder Full-Modus und behält mit `--gcmode archive` die vollständige Historie. Der Text von [[ecip-1100]] nutzt `etclabscore/core-geth` als Referenzimplementierung von MESS.

Die Arbeit an Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) liegt im Branch `forks/wasp` und ist mit Stand 2026-12-28 in keinem Release enthalten. Die meisten Nodes im Netzwerk laufen mit Core-Geth, und die [PQAI-Seite](/pqai/) enthält die Befehle für die anderen vier.
