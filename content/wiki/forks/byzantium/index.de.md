---
title: Byzantium
summary: Das Ethereum-Upgrade von 2017, das REVERT, STATICCALL und ZK-Precompiles brachte. ETC übernahm die EVM-Änderungen 2019 in Atlantis, ohne den Aufschub der Bombe und die Kürzung der Blockbelohnung.
caption: REVERT, STATICCALL und Precompiles für zk-SNARKs.
translation: machine
---

Byzantium wurde am 2017-10-16 auf Ethereum bei Block 4,370,000 aktiviert. Es brachte die Opcodes `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` und `STATICCALL`, Precompiles für Kurvenoperationen auf `alt_bn128` und für modulare Exponentiation, Statuscodes in Receipts und eine Schwierigkeitsformel, die Uncles mitzählt. EIP-649 verschob die Difficulty Bomb und senkte die Blockbelohnung von 5 auf 3 ETH.

Ethereum Classic übernahm die Änderungen an EVM und Receipts sowie EIP-100 am 2019-09-12 in [[atlantis]] bei Block 8,772,000 ([[ecip-1054]]). EIP-649 gehörte nicht dazu. ETC hatte seine Bombe bereits mit [[defuse-difficulty-bomb]] entfernt und legt die Belohnungen nach [[ecip-1017]] fest.
