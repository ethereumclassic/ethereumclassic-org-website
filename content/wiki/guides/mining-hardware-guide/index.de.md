---
title: Leitfaden zur Mining-Hardware
summary: Hardware für das Mining von ETC mit Etchash, der Ethash-Variante aus ECIP-1099, mit GPU-Speicher und DAG sowie ASICs, die Etchash unterstützen.
translation: machine
---

Ethereum Classic wird mit der Hardware und Software gemint, mit der auch Ethereum gemint wurde, bis es am 2022-09-15 zu Proof of Stake wechselte. Zum Einstieg richten Sie beides auf einen [Mining-Pool](/mining-pools/) aus, der Ethereum Classic unterstützt.

## Etchash

Der Mining-Algorithmus von Ethereum Classic ist Ethereums Ethash mit einer kleinen Änderung. Ende 2020 führte ETC mit dem [Thanos-Upgrade](/blog/2020-11-27-thanos-hard-fork-upgrade/) [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099) ein, das aus Ethash das machte, was als Etchash bekannt wurde.

Der DAG ist der Datensatz, den ein Miner im Speicher hält, und er wächst mit der Chain. 2020 überschritt der DAG von Ethereum die Grenze von 4 GB, und GPUs mit 4 GB Speicher konnten ETH nicht mehr minen. Ethereum Classic nahm die Änderung vor, damit diese Karten noch einige Jahre lang ETC minen konnten.

## Hardware-Anforderungen

Es gibt zwei Hauptarten von Hardware, mit denen sich Ethereum Classic gewinnbringend minen lässt.

### GPUs

Die besten Grafikkarten für das Mining von Ethereum Classic sind jene, die für ihre Hashrate am wenigsten Strom verbrauchen. Eine Karte braucht außerdem mehr Speicher als die Größe des DAG, die am 2026-10-27 bei 4,34 GB lag, sodass Karten mit 4 GB nicht mehr funktionieren. Suchen Sie vor der Wahl einer GPU nach Tests zum Mining von Etchash. Vorschläge finden Sie online mit der Suche nach „Best GPUs for mining Ethereum Classic in [aktuelles Jahr]“, und mehr Informationen gibt es bei [[whattomine|WhatToMine]] ([Liste der GPU-Coins](https://whattomine.com/coins?e4g=true)).

### ASICs

ASICs (Application Specific Integrated Circuits) sind speziell gefertigte Chips, die, wie der Name sagt, nur einen bestimmten Algorithmus minen. Wegen des hohen Speicherbedarfs des DAG war Ethash anfangs recht resistent gegen ASICs. Mit der Zeit gab es aber, wie bei allen profitablen Algorithmen, einen großen Anreiz, ASICs für Ethash zu bauen, und sie kamen tatsächlich auf den Markt.

Es gibt eine Reihe von ASIC-Minern für Ethereum Classic. Sie finden sie online mit der Suche nach „Ethash ASIC Miners“. Prüfen Sie in den Spezifikationen des Herstellers, ob das Gerät Etchash unterstützt.

## Hilfe

Weitere Hilfe und Rat von anderen Minern der ETC-Community bekommen Sie im Kanal #mining auf [Discord](/channels/).

## DAG-Größe im Jahr 2026

[[ecip-1099]] verdoppelte mit dem Upgrade [[thanos]] bei Block 11,700,000 die Epochenlänge von 30.000 auf 60.000 Blöcke, was den DAG halbierte und sein Wachstum verlangsamte. Der Vorschlag ging davon aus, dass Karten mit 4 GB noch drei Jahre länger minen könnten. Am 2026-10-27 gab [minerstat](https://minerstat.com/dag-size-calculator) die Größe des Etchash-DAG in Epoche 427 mit 4,34 GB an. Nach seiner Schätzung überschreitet der DAG am 2032-04-09 die Grenze von 6 GB.
