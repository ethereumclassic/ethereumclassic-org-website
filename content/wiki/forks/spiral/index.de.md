---
title: Spiral
summary: Das ETC-Upgrade von 2024, das bei Block 19,250,000 die EVM-Änderungen aus Shanghai brachte, darunter PUSH0. MESS wurde im selben Block abgeschaltet.
caption: Die Änderungen aus Shanghai. MESS wird abgeschaltet.
translation: machine
---

Spiral brachte Funktionen von Ethereums Upgrade Shanghai zu Ethereum Classic, um mit Ethereum kompatibel zu bleiben.

Die Ankündigung ist [Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/).

Spiral wurde bei Block 19,250,000 aktiviert, gemint am 2024-02-05 um 01:37 UTC, nach Tests auf Mordor ab Block 9,957,000. [[ecip-1109]] enthält EIP-3651 (warme COINBASE), EIP-3855 (PUSH0), EIP-3860 (Initcode-Grenze und Gasabrechnung) und EIP-6049 (Hinweis zur Abkündigung von SELFDESTRUCT). Es lässt EIP-4399 weg, sodass der Opcode 0x44 auf ETC weiterhin die Blockschwierigkeit zurückgibt, und EIP-4895, da ETC keine Validatoren hat. [[ecip-1110]] legte denselben Block für die Abschaltung von MESS fest, siehe [[mess-off]].
