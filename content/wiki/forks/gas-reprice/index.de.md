---
title: Gas Reprice
summary: Die erste eigene Hard Fork von ETC, bei Block 2,500,000 am 2016-10-25. Sie übernahm die Gas-Neubepreisung aus EIP-150, um die Spam-Angriffe von 2016 auf IO-lastige Opcodes zu stoppen.
caption: IO-Opcodes werden nach dem Spam von 2016 teurer.
translation: machine
---

Im Oktober 2016 wurden sowohl Ethereum als auch Ethereum Classic von Transaktions-Spam getroffen, der Opcodes nutzte, die weit unter ihren Kosten für die Nodes bepreist waren. Die Synchronisierung wurde langsamer, und gültige Transaktionen warteten lange auf einen Block. Ethereum behob dies mit Tangerine Whistle bei Block 2,463,000. Ethereum Classic übernahm dieselben Gasänderungen aus EIP-150 als [[ecip-1015]], verfasst von Cody W Burns, und aktivierte sie am 2016-10-25 bei seinem eigenen Block 2,500,000.

EIP-150 erhöhte die Gaskosten von `EXTCODESIZE`, `EXTCODECOPY`, `BALANCE`, `SLOAD`, `CALL` und `SELFDESTRUCT` und begrenzte das Gas, das ein Aufruf weitergeben kann, auf 63/64 des Restes. Die ECIP umfasste auch die Koordinationsarbeit, nämlich Releases von Classic Geth und Parity an Pools, Börsen und Wallets zu bringen.

Die Fork verlief ohne Netzwerkspaltung. Sie war das erste Protokoll-Upgrade von Ethereum Classic nach dem [[dao-fork]].

Die Ankündigung ist [Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)](/blog/2016-10-17-gas-reprice-hard-fork/).
