---
title: Geth と Parity が ETC 向けビルドを公開
summary: 2016-07-27、go-ethereum のフォークである ethereumproject が DAO のコードを取り除いた Ethereum Classic 1.4.10 をリリースし、2016-07-31 には Parity 1.2.3 が両チェーンのネットワークの安定性を修正しました。
caption: ETC 向け Geth 1.4.10 が公開され、Parity 1.2.3 が続く。
translation: machine
---

2016-07-27 の 19:41 UTC、go-ethereum の ethereumproject フォークは、タグ `6aaf5f3` の Ethereum Classic 1.4.10 を公開しました。これは「Ethereum Classic ネットワーク専用の Geth 1.4.10 ビルド」です。「DAO のコードはすべて取り除かれ」ており、追加のフラグは不要でした。最初に分岐するハッシュを BadHash マップに加えることでフォーク側のチェーンを避け、4 人のボランティアがブートノードを運用しました。続いて Classic Mist ウォレットも提供される予定でした ([GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3))。

Ethcore ([[parity-technologies]]) は 2016-07-16 の Parity 1.2.2 で、[[dao-fork]] をデフォルトで有効にして出荷していました ([Parity changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md))。CoinDesk は 2016-07-24 に、Gavin Wood が Twitter で、Ethcore は Ethereum Classic に対応する Parity を開発していると述べたと報じました ([CoinDesk](http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/))。2016-07-31 には Parity 1.2.3 がパッチリリースとして続き、「Ethereum HF と Ethereum classic の両チェーンにおけるネットワークの安定性の問題に対処」するとともに、トレース API を変更しました ([Parity changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)、[GitHub](https://github.com/openethereum/openethereum/releases/tag/v1.2.3))。
