---
summary: Chippr Robotics の Scala 3 製の実行クライアント。IOHK の Mantis を引き継ぎ、Etchash のプルーフ・オブ・ワークで Ethereum Classic と Mordor をネイティブに動かします。
translation: machine
---

Fukuii は、Input Output が Ethereum Classic 向けに書いた Scala クライアント Mantis を引き継ぐものです。[[chippr-robotics]] がメンテナンスしています。go-ethereum、Reth、Nethermind、Besu を基にしていない独自のコードベースで、Java 25 以降で動作します。

バージョン 1.0.0 は 2026-12-28 にリリースされました。チェーンを新しい配置で保存するため、以前のバージョンを動かしていたノードは一度だけ同期し直す必要があります。Ethereum Classic と Mordor では SNAP 同期がデフォルトで有効です。このリリースは [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) の Wasp の規則を無効の状態で含んでおり、どちらのネットワークにも有効化ブロックがありません。ノードはフォーク前に後続のリリースが必要です。

JSON-RPC は 127.0.0.1:8546 で待ち受けます。他の大半のクライアントが使う 8545 ではありません。マイナーは Stratum でノードに接続できますが、設定で有効にするまではオフです。このプロジェクトは tarball、zip、Java アーカイブ、Ubuntu パッケージ、Windows インストーラー、署名付きコンテナイメージを公開しています。コマンドは[PQAI のページ](/pqai/#fukuii)にあります。
