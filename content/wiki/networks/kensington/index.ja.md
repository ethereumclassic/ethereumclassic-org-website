---
title: Kensington テストネット
summary: 2019 年 6 月に始まった短命な Ethash プルーフ・オブ・ワークのテストネット。Atlantis アップグレードを複数のクライアントで試すために用意され、同年 10 月に Mordor に置き換えられました。
translation: machine
---

Kensington は、メインネットに先立って [[atlantis]] を試すための一時的なプルーフ・オブ・ワークのテストネットでした。設定ファイルは 2019-06-04 に [eth-classic/kensington](https://github.com/eth-classic/kensington) リポジトリにプッシュされ、Atlantis はブロック 100 に設定されていました ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054))。

[Mordor のローンチ投稿](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)は、次のように記載しています。

> 2019 年ジェネシス、Ethash プルーフ・オブ・ワーク、Görli Testnet Initiative と ChainSafe、`Atlantis` のアドホックなテスト、Morden - 開始ノンス = Kensington、全クライアント対応

ジェネシスファイルはチェーン ID 1337 とネットワーク ID 88 を指定しています ([Multi-Geth genesis](https://github.com/eth-classic/kensington/blob/master/mgeth.json))。チェーン ID 1337 はいくつかのローカル開発チェーンのデフォルトでもあるため、Kensington を保存したままのウォレットは両者を混同します。Parity Ethereum 2.4.7、Geth Classic 6.0.6、Multi-Geth 1.9.1 以降が参加できました。

2019 年 10 月、リポジトリは [[mordor]] が後継となったことを記すように更新されました。
