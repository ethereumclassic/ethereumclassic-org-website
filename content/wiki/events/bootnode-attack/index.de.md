---
title: Bootnode-Angriff erzwingt einen Notfall-Patch für Core-Geth
summary: Am 2026-03-18 erschien Core-Geth v1.12.21 (Aegis) als Notfall-Patch gegen einen Angriff, der ETC-Bootnodes durch fehlerhafte ECIES-Handshakes in eine Absturzschleife brachte.
aliases: [Aegis, Core-Geth v1.12.21]
caption: Core-Geth v1.12.21 behebt einen Absturzschleifen-Angriff auf Bootnodes.
translation: machine
---

[[core-geth]] v1.12.21 mit dem Namen Aegis wurde am 2026-03-18 um 23:26 UTC veröffentlicht, als „ein Notfall-Patch gegen einen laufenden Angriff auf Ethereum-Classic-Bootnodes“. Bösartiger P2P-Datenverkehr nutzte eine fehlende Eingabeprüfung im ECIES-Handshake-Pfad aus, „wodurch Nodes beim Neustart in eine Absturzschleife gerieten“. Das Release übernahm per Cherry-Pick drei Korrekturen aus dem Upstream go-ethereum, nämlich eine korrigierte Mindestlänge des Chiffrats, eine Prüfung, ob der entfernte öffentliche Schlüssel auf der erwarteten Kurve liegt, und eine Obergrenze von 2 KB für RLPx-Handshake-Nachrichten. Es enthielt keine Konsensänderungen ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)).

Das vorherige Release, v1.12.20, stammte vom 2024-06-10 ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)). go-ethereum hatte am 2026-01-13 Sicherheitshinweise zum Absturz (CVE-2026-22862) und am 2026-02-18 zur Invalid-Curve-Schwachstelle (CVE-2026-26315) veröffentlicht ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h), [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)).

Die Seite zum Sicherheitsaudit auf ethereumclassic.com hält fest, dass die Versionslinie „21 Monate ohne Sicherheitswartung geblieben“ sei, dass die Maintainer von etclabscore v1.12.21 etwa fünf Stunden nach Meldung des Angriffs aus Korrekturen erstellten, die ETC-Core-Entwickler privat offengelegt hatten, und dass vier bekannte CVEs offen blieben. v1.12.22 folgte am 2026-03-28 und v1.13.0 aus ethereumclassic/core-geth am 2026-09-14 ([Core-Geth-Sicherheitsaudits](https://ethereumclassic.com/build/clients/core-geth-security-audit)).
