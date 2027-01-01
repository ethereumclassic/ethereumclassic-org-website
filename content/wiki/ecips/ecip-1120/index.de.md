---
title: "Base-Fee-Markt mit Belohnungen für die Miner"
summary: "Ein Gebührenmarkt nach EIP-1559 für ETC, der die Base Fee über die folgenden Blöcke an die Miner zahlt, ohne Verbrennen, Treasury oder Smart Contracts."
translation: machine
---

[[istora-mandiri]] und [[diego-ll]] legten ECIP-1120 am 2025-12-04 an, und am 2026-01-12 wurde er als Entwurf über den [Pull Request 547](https://github.com/ethereumclassic/ECIPs/pull/547) in das ECIPs-Repository gemergt. Er übernimmt den Base-Fee-Markt aus EIP-1559 von [[london]], mit optionalen Type-2-Transaktionen und dem Opcode BASEFEE, während Legacy-Transaktionen weiter funktionieren.

Statt die Base Fee zu verbrennen, zahlt jeder Block seinem Miner einen Anteil der Base Fees, die über ein Fenster früherer Blöcke gesammelt wurden. Das ist eine Form der Glättung, die Tim Roughgarden in seiner Analyse von EIP-1559 beschreibt. Die Miner erhalten weiterhin die Blocksubvention nach [[ecip-1017]] und die Priority Fees.

Die vorläufigen Parameter sind ein Gas-Ziel von 8,000,000, eine anfängliche Base Fee von 1 gwei, ein Elastizitätsmultiplikator von 4 (eine Gas-Obergrenze von 32,000,000) und ein Rückblick über 64 Blöcke mit gleichmäßiger Verteilung. Laut ECIP müssen diese Werte erst in Clients implementiert und getestet werden, bevor sie endgültig sind, und die Forschung wird auf [ecip1120.dev](https://ecip1120.dev) verfolgt. Er wird als Alternative zum Treasury-Modell von [[ecip-1111]] vorgestellt.
