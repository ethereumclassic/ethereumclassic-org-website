---
summary: Hyperledger Besu に Ethereum Classic のプロトコル規則を追加し、Besu が ETC を同期して検証できるようにするプラグイン。
aliases: [Besu ETC Plugin]
translation: machine
---

Betc は Besu ETC Plugin です。Java で書かれた Ethereum クライアント [Besu](https://github.com/hyperledger/besu) に、Ethereum Classic と Mordor の規則を追加します。本家の Besu にはない拡張ポイントが必要なため、アーカイブには [besu-etc/besu](https://github.com/besu-etc/besu) フォークからビルドした Besu が含まれています。

バージョン 26.6.1-etc は 2026-07-03 にリリースされ、Spiral までの規則に対応しています。Besu がプルーフ・オブ・ワークを削除する前の最後の系列である Besu 26.6.1 を基に作られています。独自のプルーフ・オブ・ワーク検査を備えた、より新しい Besu 上のプラグインのプレリリースも同じページにあります。どちらもまだ Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) には対応していません。
