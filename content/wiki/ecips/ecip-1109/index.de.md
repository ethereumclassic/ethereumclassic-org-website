---
title: "Spiral: EVM- und Protokoll-Upgrades"
summary: "Der Meta-ECIP für die Hard Fork Spiral, die am 2024-02-05 bei Block 19,250,000 EVM-Änderungen aus Shanghai wie PUSH0 zu ETC brachte."
translation: machine
---

Christos Ziogas, [[diego-ll]] und [[meowsbits]] von der [[etc-cooperative]] legten ECIP-1109 am 2023-05-10 an. Er übernimmt vier EIPs aus dem Ethereum-Upgrade [[shanghai]]. Das sind EIP-3651 (warme COINBASE), EIP-3855 (der Opcode PUSH0), EIP-3860 (eine Größenbegrenzung und Gas-Berechnung für Initcode) und EIP-6049 (ein Hinweis, dass SELFDESTRUCT veraltet ist).

Er lässt EIP-4399 (PREVRANDAO) und EIP-4895 (Auszahlungen der Beacon Chain) weg, die von Proof of Stake abhängen. Auf ETC liefert der Opcode 0x44 weiterhin die Blockschwierigkeit.

Mordor aktivierte die Änderungen im November 2023 bei Block 9,957,000. Das Mainnet folgte bei Block 19,250,000 am 2024-02-05 um 01:37 UTC, mit [[core-geth]] v1.12.17 als dem Release, das die Unterstützung enthielt. MESS wurde nach [[ecip-1110]] am selben Block abgeschaltet. Der ECIP ist Final.
