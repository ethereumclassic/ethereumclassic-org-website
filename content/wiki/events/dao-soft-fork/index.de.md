---
title: Die DAO-Soft-Fork wird vorgeschlagen und verworfen
summary: Am 2016-06-24 ließen Geth 1.4.8 und Parity 1.2.0 die Miner über eine Soft Fork zum Einfrieren der DAO-Gelder abstimmen, und nachdem am 2016-06-28 eine Denial-of-Service-Schwachstelle bekannt geworden war, scheiterte die Abstimmung bei Block 1,800,000.
aliases: [Soft Fork DAO Wars]
caption: Die Miner stimmen über das Einfrieren der DAO-Gelder ab und verwerfen es wegen einer DoS-Lücke.
translation: machine
---

Am 2016-06-24 kündigte Péter Szilágyi Geth 1.4.8 mit dem Codenamen „DAO Wars“ an und erklärte, Parity 1.2.0 enthalte einen ähnlichen Mechanismus. Miner, die Geth mit `--dao-soft-fork` starteten, senkten die Gaslimits der Blöcke „in Richtung Pi Millionen“, die übrigen hielten sie bei 4,7 Millionen. Hätte der entscheidende Block 1800000 ein Gaslimit von 4M oder weniger gehabt, hätten aktualisierte Clients für alle DAOs DAO-Transaktionen blockiert, die Gelder freigeben, wobei einige Konten auf einer Whitelist sie zurückgeben konnten ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). Coinfox zitierte einen Reddit-Nutzer mit den Worten: „Es scheint nicht möglich, dass dieses Ding richtig getestet wurde“ ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

Am 2016-06-28 zeigten Tjaden Hess, River Keefer und Emin Gün Sirer einen Denial-of-Service-Angriffsvektor auf. Unter der Fork würden Transaktionen, die eine DAO berühren, „bei der Ausführung scheitern, ohne dass Gas berechnet wird“ ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). Am selben Tag forderte eine Sicherheitswarnung von Felix Lange die Miner auf, geth 1.4.7 zu verwenden, oder 1.4.8 ohne das Flag ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). Block 1,800,000, gemint am 2016-06-30 um 16:38 UTC, hat ein Gaslimit von 4.712.388, die Fork wurde also nicht aktiviert ([Blockscout](https://etc.blockscout.com/block/1800000)).

Laut der Zeitleiste von ethereumclassic.org entschieden die Miner „schnell, sie NICHT zu nutzen“, sodass als verbleibende Option „eine umstrittene Hard Fork“ blieb ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). Daraus wurde der [[dao-fork]].
