---
summary: Diego LL による Go 製の ETC クライアント。本家の go-ethereum に追随し、ETC メインネット (--classic) と Mordor のネイティブ対応を追加します。
aliases: [Go Ethereum Classic, Geth Classic, go-ethereum-classic]
translation: machine
---

Getc は Go Ethereum Classic の略で、[go-ethereum](https://github.com/ethereum/go-ethereum) のフォークです。本家の現行リリースに追随し、Ethereum Classic と Mordor の規則を追加しています。[[diego-ll]] がメンテナンスしており、より古い go-ethereum を基にした [[core-geth]] もメンテナンスしています。2016 年から 2019 年の Classic Geth のリリースは、それより前の別のフォークによるものです。

バージョン v1.17.12-etc.1 は 2026-12-23 に Linux、macOS、Windows 向けにリリースされました。マイニング時のブロックガス上限の目標を 800 万とし、`trace_` API を追加しています。コンセンサス規則は変わっていません。

Core-Geth がデフォルト設定で作ったデータディレクトリを、再同期せずに開けます。ただし初回の起動で保存済みの設定が書き換えられるため、先にディレクトリをバックアップしてください。デフォルトのフォルダーは通常の Geth が使うものと同じなので、`--datadir` を指定してください。Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) の規則は `forks/wasp` ブランチにあり、まだどのリリースにも含まれていません。コマンドは[PQAI のページ](/pqai/#geth-classic)にあります。
