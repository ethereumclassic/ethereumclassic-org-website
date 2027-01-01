---
title: Atlantis
summary: Das ETC-Upgrade vom 2019-09-12 bei Block 8,772,000, das die Änderungen aus Spurious Dragon und Byzantium brachte, darunter REVERT, STATICCALL und Statuscodes in Receipts.
caption: Bringt die EVM-Änderungen aus Byzantium.
translation: machine
---

Atlantis brachte die noch ausstehenden Änderungen aus Spurious Dragon und Byzantium von Ethereum zu Ethereum Classic. Es wurde am 2019-09-12 bei Block 8,772,000 aktiviert, wie in [[ecip-1054]] von meowsbits festgelegt.

Es aktivierte zehn EIPs. Aus Spurious Dragon stammen die Bereinigung des State-Trie (EIP-161) und die Größenbegrenzung für Contract-Code (EIP-170). Aus Byzantium stammen die Opcodes `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` und `STATICCALL`, die Precompiles für `alt_bn128` und modulare Exponentiation, Statuscodes von Transaktionen in Receipts (EIP-658) und eine Schwierigkeitsanpassung, die Uncles mitzählt (EIP-100).

Die Funktionen aus Constantinople wurden bewusst ausgelassen, damit diese Änderungen für sich getestet werden konnten. Sie folgten in [[agharta]]. Vor dem Mainnet lief Atlantis im Juni und Juli 2019 auf [[kensington|Kensington]] bei Block 100, auf [[kotti]] bei 716,617 und auf [[morden|Morden Classic]] bei 4,729,274.

Die Ankündigung ist [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
