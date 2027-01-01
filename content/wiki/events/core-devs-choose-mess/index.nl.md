---
title: Core Devs Call 14 stuurt MESS naar de testfase
summary: Op 2020-09-25 bracht Core Devs Call 14 ECBP-1100 (MESS) naar de status active met een testblok op Mordor, terwijl PirlGuard en VeriBlock werden overgeslagen en merged mining met Bitcoin en checkpointing werden besproken.
aliases: [Core Devs Call 14]
caption: MESS gaat naar Mordor na weken van calls over de verdediging tegen aanvallen.
translation: machine
---

Na de aanvallen van augustus 2020 (zie onder meer [[attack-2020-08-c]]) hielden de core developers een reeks calls. Een call over de schatkist op 2020-08-13 had het schatkistvoorstel van IOHK op de agenda ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-08-13-core-devs-call-treasury-discussions-initial/)). Op de calls van 2020-08-20 en 2020-08-28 kwamen wijzigingen van het miningalgoritme en andere voorstellen tegen 51%-aanvallen aan bod. Op 2020-08-28 werd RandomX verworpen, gingen de voorstellen voor Keccak256 en SHA3 naar last call en werd checkpointing ([[ecip-1097]]) overgeslagen omdat IOHK er niet bij was ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/333)). [[etc-labs]] kwam met een eigen plan van defensieve mining en een "finality arbitration system" met de naam Permapoint ([The Block](https://www.theblock.co/news/business/2020-08-20-etc-labs-strategy-51-pct-attacks-75437)).

Call 14 kwam op 2020-09-25 om 16:00 UTC bijeen. [[talha-cross]] plaatste de notulen.

> ECBP 1100 is gedemonstreerd op het testnet "messnet", het gaat naar "active" met een mordor-bloknummer om te testen, de beslissing voor mainnet hangt af van de voortgang op het testnet, nog geen bloknummer voor mainnet

PirlGuard ([[ecip-1092]]) "werd overgeslagen, niemand sprak zich ervoor uit". VeriBlock ([[ecip-1094]]) werd overgeslagen tot een presentatie de week erna. Merged mining met Bitcoin ([[ecip-1096]]) werd besproken. Checkpointing "vereist een hard fork of eventueel een soft fork, we zouden vertrouwde partijen voor een comité moeten kiezen" ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions/)). [[ecip-1099]] bleef in last call met nieuwe bloknummers ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/362)). MESS bereikte mainnet op 2020-10-11 ([[mess-on]]).
