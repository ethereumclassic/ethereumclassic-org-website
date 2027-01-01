---
title: "Fork 2 (Stinger): Frame-Transaktionen und Protokoll-Upgrades"
summary: "Entwurf des Meta-ECIP für die Hard Fork Stinger, die Frame-Transaktionen und die dafür nötigen EIPs ergänzt, damit ETC-Konten zu Post-Quanten-Signaturen wechseln können."
translation: machine
---

[[cody-burns]], [[diego-ll]] und [[istora-mandiri]] legten ECIP-1133 am 2026-12-05 an. Er definiert die Hard Fork [[stinger]], die EIP-8141, Frame-Transaktionen, in der Form zu ETC bringt, in der Ethereum sie in [[hegota]] aktiviert.

In einer Frame-Transaktion genehmigt der eigene Code des Kontos oder ein Verifizierer im Protokoll die Transaktion. EIP-8141 definiert zwei Verifizierer, secp256k1 und das Post-Quanten-Verfahren leanSPHINCS. EIP-7851 erlaubt es einem Konto, seinen ECDSA-Schlüssel abzuschalten, und diese Änderung lässt sich nicht rückgängig machen.

Die übrigen zehn EIPs sind EIP-2780, EIP-7623, EIP-7708, EIP-7778, EIP-7825, EIP-7928, EIP-7976, EIP-8037, EIP-8038 und EIP-8246. Acht davon stammen aus Ethereums Upgrade Amsterdam, einem Teil von [[glamsterdam]].

Die Fork setzt [[ecip-1132|ECIP-1132]] und [[ecip-1131|ECIP-1131]] voraus. Die Autoren erwarten, dass er sich noch ändert, bevor er den Status Draft verlässt, weil sich die Ethereum-Entwürfe, denen er folgt, noch ändern. Die Aktivierungsblöcke für Mordor und Mainnet sind TBD (noch offen).
