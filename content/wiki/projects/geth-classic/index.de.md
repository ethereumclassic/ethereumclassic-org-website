---
summary: "ETC-Client in Go von Diego LL, der dem Upstream go-ethereum folgt und native Unterstützung für das ETC-Mainnet (--classic) und Mordor ergänzt."
translation: machine
---

Getc, kurz für Go Ethereum Classic, ist ein Fork von [go-ethereum](https://github.com/ethereum/go-ethereum), der dessen aktuellen Releases folgt und die Regeln von Ethereum Classic und Mordor ergänzt. [[diego-ll]] pflegt ihn, ebenso wie [[core-geth]], das auf einem älteren go-ethereum beruht. Die Classic-Geth-Releases von 2016 bis 2019 stammten aus einem früheren, separaten Fork.

Version v1.17.12-etc.1 erschien am 2026-12-23 für Linux, macOS und Windows. Beim Mining zielt sie auf ein Block-Gaslimit von 8 Millionen und ergänzt die `trace_`-API. Die Konsensregeln haben sich nicht geändert.

Getc öffnet ein Datenverzeichnis, das Core-Geth mit Standardeinstellungen angelegt hat, ohne neue Synchronisierung, schreibt aber beim ersten Start die gespeicherten Einstellungen um. Sichern Sie das Verzeichnis daher vorher. Setzen Sie `--datadir`, denn der Standardordner ist derselbe, den das gewöhnliche Geth verwendet. Die Regeln für Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) liegen auf dem Branch `forks/wasp` und sind noch in keinem Release. Die [PQAI-Seite](/pqai/#geth-classic) enthält die Befehle.
