---
title: Kensington-Testnet
summary: Ein kurzlebiges Ethash-Proof-of-Work-Testnet vom Juni 2019, eingerichtet, um das Atlantis-Upgrade mit mehreren Clients zu erproben, und im Oktober desselben Jahres durch Mordor ersetzt.
translation: machine
---

Kensington war ein temporäres Proof-of-Work-Testnet, um [[atlantis]] vor dem Mainnet zu erproben. Seine Konfigurationsdateien wurden am 2019-06-04 in das Repository [eth-classic/kensington](https://github.com/eth-classic/kensington) hochgeladen, mit Atlantis ab Block 100 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)).

Der [Beitrag zum Start von Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) führt es so auf.

> Genesis 2019, Ethash-Proof-of-Work, Görli Testnet Initiative & ChainSafe, Ad-hoc-Tests von `Atlantis`, Morden - Start-Nonce = Kensington, Unterstützung aller Clients

Die Genesis-Dateien geben die Chain-ID 1337 und die Netzwerk-ID 88 an ([Multi-Geth-Genesis](https://github.com/eth-classic/kensington/blob/master/mgeth.json)). Die Chain-ID 1337 ist auch die Voreinstellung mehrerer lokaler Entwicklungs-Chains, sodass eine Wallet, in der Kensington noch gespeichert ist, beide verwechselt. Parity Ethereum 2.4.7, Geth Classic 6.0.6 und Multi-Geth 1.9.1 oder neuer konnten beitreten.

Im Oktober 2019 wurde das Repository aktualisiert und vermerkte, dass [[mordor]] es ersetzt hatte.
