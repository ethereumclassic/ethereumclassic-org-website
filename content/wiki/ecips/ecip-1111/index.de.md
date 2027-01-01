---
title: "Base-Fee-Markt und Umleitung"
summary: "Der zentrale Olympia-ECIP. Er würde EIP-1559 und EIP-3198 auf ETC aktivieren und die Base Fee einer festen Vault-Adresse gutschreiben, statt sie zu verbrennen."
translation: machine
---

[[cody-burns]] und [[chris-mercer]] legten ECIP-1111 am 2025-07-04 als ersten der Olympia-ECIPs an. Der ETC-Blog stellte sie noch am selben Tag zur Prüfung durch die Community vor.

Der ECIP übernimmt den Gebührenmarkt aus EIP-1559 und den Opcode BASEFEE (0x48) aus dem Ethereum-Upgrade [[london]]. Während Ethereum die Base Fee verbrennt, schreibt ECIP-1111 sie einer Adresse `SOVEREIGNTY_VAULT` gut, die in der Chain-Konfiguration jedes Clients hinterlegt ist, sodass eine Änderung dieser Adresse eine weitere Hard Fork erfordert. Die Gutschrift erfolgt innerhalb des Zustandsübergangs jeder Transaktion als direkte Änderung des Guthabens, und es läuft kein Contract-Code. Die Blockbelohnungen nach [[ecip-1017]] und die Priority-Fee-Trinkgelder an die Miner bleiben unverändert.

Die Base Fee beginnt am Fork-Block bei 1 gwei, und für jeden Block danach gilt zusätzlich eine dauerhafte Untergrenze von 1 gwei. Das Vault-Konto selbst ist in [[ecip-1112]] spezifiziert. Alternativen, die die Base Fee an die Miner leiten, sind [[ecip-1116]] und [[ecip-1120]]. Die Aktivierungsblöcke für Mordor und Mainnet sind TBD (noch offen), und der ECIP ist ein Entwurf (Status Draft).
