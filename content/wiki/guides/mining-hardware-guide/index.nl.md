---
title: Handleiding mininghardware
summary: Hardware om ETC te minen met Etchash, de variant van Ethash uit ECIP-1099, over GPU-geheugen en de DAG, en over ASIC's die Etchash ondersteunen.
translation: machine
---

Ethereum Classic wordt gemined met de hardware en software waarmee Ethereum werd gemined totdat het op 2022-09-15 overstapte op Proof of Stake. Om te beginnen richt je ze op een [miningpool](/mining-pools/) die Ethereum Classic ondersteunt.

## Etchash

Het miningalgoritme van Ethereum Classic is Ethash van Ethereum met één kleine wijziging. Eind 2020, tijdens de [upgrade Thanos](/blog/2020-11-27-thanos-hard-fork-upgrade/), voerde ETC [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099) in, waarmee Ethash werd omgevormd tot wat bekend werd als Etchash.

De DAG is de dataset die een miner in het geheugen houdt, en hij groeit mee met de keten. In 2020 werd de DAG van Ethereum groter dan 4 GB, waarna GPU's met 4 GB geheugen geen ETH meer konden minen. Ethereum Classic voerde de wijziging door zodat die kaarten nog een aantal jaren ETC konden blijven minen.

## Hardwarevereisten

Er zijn twee hoofdsoorten hardware waarmee je Ethereum Classic winstgevend kunt minen.

### GPU's

De beste videokaarten om Ethereum Classic te minen zijn de kaarten die voor hun hashrate het minste stroom verbruiken. Een kaart heeft ook meer geheugen nodig dan de DAG, die op 2026-10-27 4.34 GB groot was, dus kaarten met 4 GB werken niet meer. Zoek voordat je een GPU kiest naar reviews over het minen van Etchash. Je kunt online zoeken naar "Best GPUs for mining Ethereum Classic in [huidig jaar]" voor suggesties, en [[whattomine|WhatToMine]] ([lijst met GPU-coins](https://whattomine.com/coins?e4g=true)) bezoeken voor meer informatie.

### ASIC's

ASIC's, of Application Specific Integrated Circuits, zijn speciaal gemaakte chips die, zoals de naam zegt, ontworpen zijn om één specifiek algoritme te minen. Door de geheugenintensieve eisen van de DAG was Ethash oorspronkelijk vrij bestand tegen ASIC's, maar na verloop van tijd ontstond er, zoals bij alle winstgevende algoritmen, een grote prikkel om ASIC's voor Ethash te bouwen, en die kwamen ook op de markt.

Er is een reeks ASIC-miners voor Ethereum Classic. Je vindt ze door online te zoeken naar "Ethash ASIC Miners". Controleer in de specificaties van de fabrikant of ze Etchash ondersteunen.

## Ondersteuning

Voor meer hulp en advies van andere miners in de ETC-community kun je terecht in het kanaal #mining op [Discord](/channels/).

## Grootte van de DAG in 2026

[[ecip-1099]] verdubbelde de epochlengte van 30,000 naar 60,000 blokken bij blok 11,700,000 in de upgrade [[thanos]], waardoor de DAG halveerde en trager groeide. Het voorstel verwachtte dat kaarten met 4 GB nog drie jaar zouden kunnen minen. Op 2026-10-27 schatte [minerstat](https://minerstat.com/dag-size-calculator) de Etchash-DAG op 4.34 GB in epoch 427. De schatting voor het moment waarop de DAG 6 GB passeert is 2032-04-09.
