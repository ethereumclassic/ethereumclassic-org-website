---
title: "Mystique: EVM- und Protokoll-Upgrades"
summary: "Die Spezifikation der Hard Fork Mystique, die im Februar 2022 bei Block 14,525,000 Ethereums London-Änderungen ohne das Verbrennen der Gebühr aus EIP-1559 zu ETC brachte."
translation: machine
---

Cody Burns schrieb ECIP-1104 am 2021-07-28. Aus London übernimmt er EIP-3529, das die Gas-Rückerstattung für SELFDESTRUCT abschafft und die Rückerstattungen für SSTORE senkt, sowie EIP-3541, das neue Contracts ablehnt, deren Code mit dem Byte 0xEF beginnt.

Er lässt EIP-1559 und den Opcode BASEFEE (EIP-3198) weg, weil eine verbrannte Base Fee der Geldpolitik von [[ecip-1017]] widerspricht. Er lässt auch die Verzögerung der Difficulty Bomb aus EIP-3554 weg, da ETC die Bombe bereits entfernt hatte. Die Aktivierungsblöcke waren 5,520,000 auf Mordor, 5,578,000 auf Kotti und 14,525,000 im Mainnet, wo [[mystique]] am 2022-02-12 aktiviert wurde. Der ECIP führt Core-Geth und Hyperledger Besu als implementierende Clients auf. Der ECIP ist Final.
