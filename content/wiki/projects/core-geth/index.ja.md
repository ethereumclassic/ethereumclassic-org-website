---
summary: Ethereum Classic と Mordor テストネット向けの Go クライアント。go-ethereum の派生版で、上流のリリースを取り込んでいます。Diego LL がメンテナンスしています。
translation: machine
---

Core-Geth は [go-ethereum](https://github.com/ethereum/go-ethereum) の派生版で、上流の RPC、CLI、ストレージのレイアウトを保ちながら、Ethereum Classic、Mordor テストネット、そのほかのプルーフ・オブ・ワークのチェーン向けの設定を追加しています。Ethereum Classic Core は 2020-03-05 に、これを go-ethereum のディストリビューションとして発表しました。2020-05-21 には ETC Labs Core が、ノード運用者が Parity から Core-Geth に移行するためのガイドを公開しました。

[[etc-cooperative]] は 2021-12-22 に、Core-Geth の開発に資金を提供していると発表しました。現在は [[diego-ll]] がこのクライアントをメンテナンスしています。リリースは `etclabscore/core-geth` リポジトリから LGPL-3.0 で公開され、Linux、macOS、Windows といくつかの ARM ターゲット向けのビルドがあります。執筆時点の最新リリースは 2026-08-14 に公開された v1.12.23 で、go-ethereum の p2p メッセージの遅延デコードをバックポートしています。

このクライアントは snap または full モードで同期し、`--gcmode archive` を指定すると全履歴を保持します。[[ecip-1100]] の本文は、`etclabscore/core-geth` を MESS のリファレンス実装としています。

Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) の作業は `forks/wasp` ブランチで進められており、2026-12-28 時点ではどのリリースにも含まれていません。ネットワークのほとんどのノードは Core-Geth を動かしています。ほかの 4 つのクライアントのコマンドは[PQAI のページ](/pqai/)にあります。
