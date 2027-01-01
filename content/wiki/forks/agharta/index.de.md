---
title: Agharta
summary: Das ETC-Upgrade vom 2020-01-12 bei Block 9,573,000, das CREATE2, EXTCODEHASH und die bitweisen Shift-Opcodes aus Constantinople brachte, ohne die SSTORE-Änderung aus EIP-1283.
caption: Die Änderungen aus Constantinople, CREATE2 inklusive.
translation: machine
---

Agharta brachte die EVM-Opcodes aus dem Ethereum-Upgrade Constantinople zu Ethereum Classic. Es wurde am 2020-01-12 bei Block 9,573,000 aktiviert, wie in [[ecip-1056]] von meowsbits und Wei Tang festgelegt.

Es aktivierte drei EIPs. EIP-145 ergänzt bitweise Shift-Befehle, EIP-1014 den Opcode `CREATE2` und EIP-1052 `EXTCODEHASH`. Außerdem übernahm es die Petersburg-Änderung von Ethereum, die die Netto-Gasabrechnung für `SSTORE` aus EIP-1283 wieder entfernte, nachdem ein Reentrancy-Problem entdeckt worden war.

Die Testnets kamen zuerst. [[morden|Morden Classic]] stellte am 2019-11-13 bei Block 5,000,381 um, Mordor am 2019-11-20 bei 301,243 und Kotti am 2019-12-11 bei 1,705,549.

Die Ankündigung ist [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
