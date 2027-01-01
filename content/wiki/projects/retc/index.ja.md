---
summary: Ethereum Classic と Mordor 向けの Rust 製クライアント。改変していない本家の Reth を基に、独自のプルーフ・オブ・ワーク同期、マイニング、ETC の規則を備えます。
translation: machine
---

Retc は、Rust で書かれた Ethereum クライアント [Reth](https://github.com/paradigmxyz/reth) 上で Ethereum Classic と Mordor を動かします。Reth にはプルーフ・オブ・ワークがないため、Retc は独自の同期、Etchash の検証、マイニングを持ち込み、Reth のコードは改変していません。Apache 2.0 と MIT のライセンスで提供されています。

このプロジェクトは、新しいコードであり実験的なものとして扱うべきだとしています。最初のリリース v0.1.0 は 2026-12-31 に公開され、Linux と Apple シリコン搭載 Mac 向けのバイナリがあります。ソースからのビルドには Rust 1.100 以降が必要です。snap 同期はありません。ノードは、ジェネシスからチェーンを再実行するか、`retc download` でプロジェクトが公開するスナップショットから開始します。

マイナーは `eth_getWork` と `eth_submitWork` で接続します。Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) の規則は `forks/wasp` ブランチにあります。コマンドは[PQAI のページ](/pqai/#retc)にあります。
