---
title: Wasp
summary: Die erste von zwei geplanten PQAI-Forks auf ETC. Sie ergänzt EIP-7702 und eine auf null festgelegte Base Fee. Ziel für Mordor ist Anfang Februar 2027, für das Mainnet Q1 2027.
aliases: [PQAI-Fork 1]
caption: Konten können Code ausführen, und die Base Fee ist null.
translation: machine
---

Wasp ist die erste der beiden Forks im PQAI-Plan, der die Konten von Ethereum Classic auf den Tag vorbereitet, an dem ein Quantencomputer die heutigen Signaturen brechen kann. [[ecip-1132|ECIP-1132]] von [[cody-burns]], [[diego-ll]] und [[istora-mandiri]] spezifiziert sie. Es ist ein Entwurf (Status Draft), und die Blöcke für Mordor und Mainnet sind TBD (noch offen).

Die Fork übernimmt fünf EIPs aus den Ethereum-Upgrades [[london]], [[cancun]] und [[prague]]:

- EIP-7702 lässt eine bestehende Adresse Contract-Code ausführen. Ein Konto kann das später nutzen, um zu Post-Quanten-Signaturen zu wechseln und seine Adresse zu behalten.
- EIP-1559 bringt das neuere Transaktionsformat. [[ecip-1131|ECIP-1131]] legt die Base Fee auf null fest, sodass nichts verbrannt wird und die Miner die gesamte Gebühr erhalten.
- EIP-1153 ergänzt Transient Storage.
- EIP-5656 ergänzt den Opcode `MCOPY`.
- EIP-6780 beschränkt `SELFDESTRUCT` auf Contracts, die in derselben Transaktion erstellt wurden.

Seit dem 2026-12-20 läuft Wasp auf einem öffentlichen Devnet mit [[core-geth]], [[geth-classic]], [[nethermind-etc-plugin]] und [[retc]]. Auf dem [[community-call-65]] einigten sich die Client-Maintainer darauf, eine Aktivierung auf Mordor Anfang Februar 2027 anzustreben. Ziel für das Mainnet ist Q1 2027. Jeder Node braucht vor der Fork ein neues Release, und die [PQAI-Seite](/pqai/) verfolgt, wie weit jeder Client ist. [[stinger]] ist die zweite Fork.
