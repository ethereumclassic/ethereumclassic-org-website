---
title: Geth und Parity liefern Builds für ETC aus
summary: Am 2016-07-27 veröffentlichte der ethereumproject-Fork von go-ethereum Ethereum Classic 1.4.10 ohne den DAO-Code, und am 2016-07-31 behob Parity 1.2.3 Probleme der Netzwerkstabilität auf beiden Chains.
caption: Geth 1.4.10 für ETC erscheint, Parity 1.2.3 folgt.
translation: machine
---

Um 19:41 UTC am 2016-07-27 veröffentlichte der ethereumproject-Fork von go-ethereum Ethereum Classic 1.4.10, Tag `6aaf5f3`, einen „Build von Geth 1.4.10, der ausschließlich für das Ethereum-Classic-Netzwerk bestimmt ist“. Aus ihm war „der gesamte DAO-Code entfernt“, und er benötigte keine zusätzlichen Flags. Er hielt sich von der Fork-Chain fern, indem er den ersten abweichenden Hash in die BadHash-Map aufnahm, und vier Freiwillige betrieben seine Bootnodes. Eine Classic-Mist-Wallet sollte folgen ([GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3)).

Ethcore ([[parity-technologies]]) hatte den [[dao-fork]] bereits am 2016-07-16 in Parity 1.2.2 standardmäßig aktiviert ausgeliefert ([Parity-Changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)). CoinDesk berichtete am 2016-07-24, Gavin Wood habe auf Twitter erklärt, Ethcore arbeite an einer Version von Parity, die Ethereum Classic unterstützen werde ([CoinDesk](http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/)). Parity 1.2.3 folgte am 2016-07-31 als Patch-Release, das „Probleme der Netzwerkstabilität sowohl für die Ethereum-HF- als auch für die Ethereum-Classic-Chain behebt“ und die Tracing-API änderte ([Parity-Changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md), [GitHub](https://github.com/openethereum/openethereum/releases/tag/v1.2.3)).
