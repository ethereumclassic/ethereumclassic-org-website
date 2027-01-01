---
title: Carbonvote legt die Standardeinstellung für die Hard Fork fest
summary: Eine Carbonvote-Coin-Abstimmung, ausgezählt bei Block 1,894,000 am 2016-07-16, ergab rund 3,96 Millionen ETH für die DAO-Hard-Fork und 0,58 Millionen dagegen, und Geth machte die Fork zum Standard.
aliases: [Carbonvote]
caption: Eine Coin-Abstimmung schaltet den DAO-Fork standardmäßig ein.
translation: machine
---

Am 2016-07-15 schrieb [[jeffrey-wilcke]] im Blog der [[ethereum-foundation]], dass „das Community-Werkzeug Carbonvote genutzt wird, um die Standardoption zur Fork für Geth festzulegen“, wobei die Stimmen bei Block 1894000 ausgezählt würden ([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)). Die Fork sollte Christoph Jentzschs Spezifikation vom 2016-07-14 folgen, die den Ether von The DAO und ihren Child DAOs bei Block 1920000 in einen Auszahlungsvertrag verschiebt ([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)). Die Inhaber stimmten ab, indem sie eine Transaktion über 0 ETH an eine JA- oder NEIN-Adresse sandten, und der gesamte Ether auf der sendenden Adresse zählte ([Carbonvote](http://www.carbonvote.com/)).

Block 1894000 wurde um 06:20 UTC am 2016-07-16 gemint ([Blockscout](https://etc.blockscout.com/block/1894000)). Carbonvote zeigte 3.964.371 ETH für JA und 577.899 ETH für NEIN ([Carbonvote](http://www.carbonvote.com/)). Wikipedia beziffert die Beteiligung auf 5,5 % des Angebots von 82.054.716 ETH, mit 87 % Zustimmung, wobei ein Viertel der Ja-Stimmen von einer einzigen Adresse stammte ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). Geth 1.4.10, veröffentlicht um 16:31 UTC desselben Tages, sollte „gemäß der Mehrheitsabstimmung standardmäßig die Fork unterstützen“, wenn keine Wahl getroffen worden war ([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)). Parity 1.2.2 folgte um 17:03 UTC mit der „standardmäßig aktivierten“ Hard Fork ([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2)).

Der Gründungsbeitrag des ETC-Projekts nannte es eine „sorgfältig versteckte, fork-freundliche“ Abstimmung und las das Ergebnis so, dass 19 % der Inhaber dagegen waren ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)). Die Fork wurde vier Tage später als [[dao-fork]] ausgeführt.
