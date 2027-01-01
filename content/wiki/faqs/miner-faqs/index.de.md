---
title: FAQ für Miner
summary: Häufig gestellte Fragen für alle, die die Proof-of-Work-Blockchain Ethereum Classic minen möchten.
translation: machine
---

> Sie finden hier keine Antwort auf Ihre Frage? Fragen Sie auf dem [Discord](/channels/)-Server der ETC-Community. Besonders interessant ist für Sie womöglich der Kanal `#trading` im ETC-Discord.

Sie sind Miner oder möchten lernen, wie man ETC mint? Dann ist diese Seite für Sie.

## Welche Hardware brauche ich, um ETC zu minen? {#what-hardware-do-i-need-to-mine-etc}

Die beiden wichtigsten Hardware-Kategorien für das Mining von Ethereum Classic sind GPUs und ASICs, und in jeder gibt es viele Optionen. Einen kurzen Leitfaden zur Auswahl finden Sie im Bereich [Mining-Hardware](/mining-hardware-guide/).

## Mit welcher Software kann ich ETC minen? {#what-software-can-i-use-to-mine-etc}

Je nach Betriebssystem gibt es verschiedene Möglichkeiten. Unter [Mining-Software](/mining-software/) finden Sie die passenden Werkzeuge. Video-Tutorials finden Sie außerdem online mit der Suche nach „How to mine Ethereum Classic“.

## Ich habe früher ETH gemint. Was muss ich tun, um auf ETC umzusteigen? {#switching-from-mining-eth}

Ethereum hat das Proof-of-Work-Mining mit dem Merge am 2022-09-15 beendet. ETC nutzt Etchash, eine Version von Ethash mit doppelter Epochenlänge (ECIP-1099, aktiv ab Block 11,700,000). Dieselben GPUs und ASICs funktionieren also, und der Umstieg bedeutet nur, Ihren Miner auf einen Pool zu richten, der ETC unterstützt.

## Was ist ein Mining-Pool? {#what-is-a-mining-pool}

Da Ethereum Classic eine hohe Hashrate hat, ist es sehr unwahrscheinlich, dass ein kleiner Solo-Miner das Glück hat, allein einen Block zu finden. Wer keinen großen Mining-Betrieb hat, schließt sich deshalb meist einem Mining-Pool an und erhält kleinere, aber regelmäßigere Belohnungen im Verhältnis zur beigesteuerten Hashrate.

## Welche Mining-Pools unterstützen ETC? {#which-mining-pools-support-etc}

Eine Liste der Pools, die Ethereum Classic unterstützen, finden Sie im Bereich [Mining-Pools](/mining-pools/), Kennzahlen zur Größe dieser Pools im Bereich [Netzwerkmonitore](/network-monitors/).

## Welcher Mining-Pool ist der beste? {#which-mining-pool-is-best}

Suchen Sie einen Pool mit niedrigen Gebühren, der groß genug ist, um einigermaßen regelmäßig Blöcke zu finden. Es muss nicht unbedingt der größte Pool sein, denn eine auf verschiedene Pools verteilte Hashrate hilft, Ethereum Classic dezentral zu halten.

## Lohnt es sich, ETC zu minen? {#is-it-profitable-to-mine-etc}

Der Großteil der Hashrate von ETC stammt heute von Etchash-ASICs, die weit effizienter minen als GPUs. Ob sich Mining lohnt, hängt von der Effizienz und dem Umfang Ihrer Hardware ab und vor allem davon, was Sie für Strom bezahlen.

Manche Nutzer minen bewusst mit Verlust, weil sie so „frische“ ETC ohne Vorgeschichte für Transaktionen erhalten.

::see-also{ids="is-etchash-asic-resistant ecip-1099"}

## Welchen Mining-Algorithmus nutzt Ethereum Classic? {#which-mining-algorithm}

Ethereum Classic nutzt den Mining-Algorithmus [Etchash](https://github.com/eth-classic/etchash), eine Version von Ethereums Ethash, die die Epochenlänge verdoppelt, sodass der DAG halb so schnell wächst ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), aktiv seit dem Thanos-Upgrade bei Block 11,700,000 am 2020-11-28). Hardware, mit der vor dem Merge ETH gemint wurde, kann auch ETC minen.

## Wie hoch ist die Blockbelohnung von Ethereum Classic? {#what-is-the-block-reward}

Die wichtigste Einnahmequelle der Miner ist die feste Grundbelohnung nach ECIP-1017. Alle 5 Millionen Blöcke sinkt sie um 20 %, ähnlich wie beim Halving von Bitcoin. Seit Block 25,000,001 am 2026-07-22 beträgt sie 1,6384 ETC pro Block.

Daneben gibt es drei weitere Einnahmequellen, die Miner bei der Berechnung der Rentabilität berücksichtigen sollten. Sie hängen vor allem von der Nutzung des Netzwerks ab:

- Transaktionsgebühren
- Uncle-Rate
- MEV (Miner Extractable Value)

## Ist der Mining-Algorithmus von Ethereum Classic ASIC-resistent? {#is-etchash-asic-resistant}

Ethash wurde ursprünglich speicherintensiv entworfen, damit sich ASICs (wie die für den SHA256-Algorithmus von Bitcoin gebauten) nicht lohnen.

Mit der Zeit setzte sich die Erkenntnis durch, dass [es so etwas wie ASIC-Resistenz nicht gibt](https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/). Jeder Mining-Algorithmus, der profitabel ist, schafft irgendwann einen Anreiz für Chipdesigner, Optimierungen genau für diesen Algorithmus zu entwickeln. Genau das ist bei Ethash passiert (und Etchash hat es geerbt).

Etchash-ASICs werden heute von mehreren Herstellern angeboten. Die Serie Antminer E9 von [[bitmain|Bitmain]] kam im Juli 2022 in den Verkauf, und [[jasminer|Jasminer]] stellt die Serien X4 und X16 her. Bei gleicher Hashrate verbrauchen sie weniger Strom als eine GPU.

::see-also{ids="ecip-1099 is-it-profitable-to-mine-etc"}

## Welcher Anteil der Blockbelohnung von ETC geht an die Miner? {#how-much-reward-goes-to-miners}

100 %. Anders als viele andere Projekte, bei denen ein Teil der Blockbelohnung in eine zentrale Kasse fließt, bleibt ETC in dieser Hinsicht vollkommen neutral. 2021 lehnte die ETC-Community einen solchen [Kassenvorschlag](https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098) ab.

::see-also{ids="ecip-1098 ecip-1017"}

## Stellt Ethereum Classic seinen Mining-Algorithmus auf SHA3 um? {#is-etc-switching-to-sha3}

Nein. ECIP-1049, der Vorschlag von 2019, den Mining-Algorithmus von ETC auf Keccak-256 (SHA3) umzustellen, wurde zurückgezogen.

Bevor Ethereum zu Proof of Stake wechselte, wurde lange darüber diskutiert, ob ETC auf SHA3 umsteigen sollte, unter anderem zum Schutz vor „The Flood“, also brachliegender Hashrate, mit der man die Chain nach dem Merge per 51-%-Angriff hätte angreifen können.

Seit The Merge ist ETC nicht etwa angegriffen worden, sondern zum „Spitzenprädator“ der Ethash-Familie von Mining-Algorithmen geworden, was einen 51-%-Angriff weit schwieriger macht. Ein Wechsel zu einem völlig neuen SHA3-Algorithmus würde diese sichere Position opfern und wird nicht mehr ernsthaft diskutiert.

::see-also{ids="ecip-1049"}

## Wird ETC künftig zu Proof of Stake wechseln? {#will-etc-switch-to-proof-of-stake}

Technisch ist jede Änderung an Ethereum Classic *möglich*, doch ein Wechsel zu Proof of Stake ist praktisch nicht haltbar, denn es hat sich ein Konsens darüber gebildet, dass Proof of Work bei der Zensurresistenz überlegen ist. Jeder Vorschlag, Proof of Stake auf Ethereum Classic einzuführen, würde zunächst belächelt. Würde er in den Client-Code gedrückt, käme es zu einem Chain Split mit zwei Chains. Was auch geschieht, es wird eine Version von Ethereum Classic geben, die bei Proof of Work bleibt, sodass Versuche, PoS einzuführen, weitgehend ins Leere laufen.

Mehr dazu lesen Sie im Bereich [Proof of Work](/why-proof-of-work/).

## Was ist ein Uncle? {#what-is-an-uncle}

Mehrere Miner konkurrieren darum, Blöcke an die Blockchain anzuhängen. Zwangsläufig verlieren einige diesen Wettbewerb. Die Blockchain verweist auf die unterlegenen Blöcke, um sich selbst sicherer zu machen. Diese unterlegenen Blöcke, die zur Sicherheit der Blockchain beitragen, heißen _Uncles_ (Onkel). Der Begriff kommt daher, dass Blöcke vorausgehende _Eltern_-Blöcke haben. Die unterlegenen Blöcke sind keine Eltern, aber mit den Eltern verwandt. Sie sind also so etwas wie Onkel.

- [All About Ethereum - Uncles](https://youtu.be/iIhxtuIhT_g)
