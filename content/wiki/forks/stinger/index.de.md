---
title: Stinger
summary: Die zweite von zwei geplanten PQAI-Forks auf ETC. Sie ergänzt Frame-Transaktionen, mit denen ein Konto Post-Quanten-Signaturen verwenden kann. Ziel ist Q2 2027.
aliases: [PQAI-Fork 2]
caption: Konten können zu Post-Quanten-Signaturen wechseln.
translation: machine
---

Stinger ist die zweite Fork im PQAI-Plan und folgt auf [[wasp]]. [[ecip-1133|ECIP-1133]] von [[cody-burns]], [[diego-ll]] und [[istora-mandiri]] spezifiziert sie. Es ist ein Entwurf (Status Draft), an dem seine Autoren noch Änderungen erwarten, und die Blöcke für Mordor und Mainnet sind TBD (noch offen).

Der Hauptteil sind die Frame-Transaktionen aus EIP-8141, die Ethereum für sein Upgrade [[hegota]] plant. Eine Frame-Transaktion wird durch den eigenen Code des Kontos oder durch einen Verifizierer im Protokoll genehmigt, und einer der beiden Verifizierer ist leanSPHINCS, ein Post-Quanten-Signaturverfahren. EIP-7851 erlaubt es einem Konto, seinen alten ECDSA-Schlüssel dauerhaft abzuschalten. Der Umstieg ist die Entscheidung jedes einzelnen Kontos, und ein bestehendes Konto kann seine Adresse behalten.

Die übrigen zehn EIPs sind solche, von denen Frame-Transaktionen abhängen, die meisten aus dem Ethereum-Upgrade Amsterdam (siehe [[glamsterdam]]). Die Gaskosten für das Anlegen von State sind noch offen, weil Ethereums Werte nicht zum Block-Gaslimit von ETC von rund 8 Millionen passen.

Ziel für Stinger ist Q2 2027, und es kann nicht vor Wasp aktiviert werden. ECIP-1133 hält es zudem von Mordor fern, bis Ethereum die Version von EIP-8141 festlegt, die es aktivieren wird.
