---
title: Kotti テストネット
summary: Ethereum Classic の引退した Clique プルーフ・オブ・オーソリティのテストネット。2018 年に立ち上げられ、2023 年 7 月に Core-Geth から削除されました。
translation: machine
---

Kotti は、Görli テストネット構想の一環として 2018 年 12 月に立ち上げられました ([eth-classic/kotti](https://github.com/eth-classic/kotti))。Clique プルーフ・オブ・オーソリティを使い、EVM に対応した初のクロスクライアント PoA ネットワークと説明されていました ([Mordor のローンチ投稿](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch))。コインは Kotti Ether (KOT) でした。

ETC のハードフォークは、[[mordor]] と並んで、メインネットより先に Kotti で有効化されました。Core-Geth v1.12.4 は 2022 年 1 月、Kotti の Mystique をブロック 5,578,000 に設定しました ([リリースノート](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4))。

Core-Geth v1.12.13 は、2023-07-07 に Kotti のサポートを終了しました ([リリース](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13)、[PR 552](https://github.com/etclabscore/core-geth/pull/552))。リリースノートは、まだ同期を続ける人に対し、v1.12.12 を使うか、Kotti のジェネシスをインポートした v1.12.13 を使うよう案内しています。ethereum-lists のチェーンレジストリは、チェーン 6 を RPC エンドポイントのない非推奨のものとしています。
