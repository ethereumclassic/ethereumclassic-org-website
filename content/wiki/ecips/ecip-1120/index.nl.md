---
title: Feemarkt met base fee en beloningen voor miners
summary: Een feemarkt volgens EIP-1559 voor ETC die de base fee over de volgende blokken aan miners uitbetaalt, zonder verbranden, schatkist of smart contracts.
translation: machine
---

[[istora-mandiri]] en [[diego-ll]] maakten ECIP-1120 aan op 2025-12-04, en op 2026-01-12 is de ECIP via [pull request 547](https://github.com/ethereumclassic/ECIPs/pull/547) als Draft in de ECIPs-repo gemerged. De ECIP neemt de base-fee-markt van EIP-1559 uit [[london]] over, met vrijwillig te gebruiken Type 2-transacties en de opcode BASEFEE, terwijl legacy-transacties blijven werken.

In plaats van de base fee te verbranden, betaalt elk blok zijn miner een deel van de base fees die over een venster van eerdere blokken zijn geïnd. Dit is een vorm van de uitsmering die Tim Roughgarden in zijn analyse van EIP-1559 beschrijft. Miners ontvangen nog steeds de bloksubsidie van [[ecip-1017]] en de priority fees.

De voorlopige parameters zijn een gasdoel van 8,000,000, een start-base-fee van 1 gwei, een elasticiteitsfactor van 4 (een gasplafond van 32,000,000) en een terugblik van 64 blokken met een uniforme verdeling. Volgens de ECIP moeten deze waarden in clients worden geïmplementeerd en getest voordat ze definitief zijn, en het onderzoek wordt bijgehouden op [ecip1120.dev](https://ecip1120.dev). De ECIP wordt gepresenteerd als alternatief voor het schatkistmodel van [[ecip-1111]].
