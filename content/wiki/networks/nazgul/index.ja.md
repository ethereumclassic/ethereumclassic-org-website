---
title: Nazgul テストネット
summary: 2019 年 8 月に始まった一時的な Ethash プルーフ・オブ・ワークのテストネット。Whiteblock と共同で Atlantis アップグレードの負荷テストを行うために運用され、同年 10 月に Mordor に置き換えられました。
translation: machine
---

Nazgul は、[[atlantis]] がメインネットに届く前に負荷をかけるために作られた、短命なプルーフ・オブ・ワークのテストネットでした。設定は 2019-08-20 に [eth-classic/nazgul](https://github.com/eth-classic/nazgul) リポジトリに公開され、Atlantis はブロック 0 から有効でした。[Mordor のローンチ投稿](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)は、次のように説明しています。

> 2019 年ジェネシス、Ethash プルーフ・オブ・ワーク、Görli Testnet Initiative と Whiteblock、`Atlantis` の負荷テスト、一時的なテストネット

チェーン仕様はチェーン ID 1447 とネットワーク ID 88 を指定しています ([Parity chain spec](https://github.com/eth-classic/nazgul/blob/master/parity.json))。Parity Ethereum 2.5.6、Geth Classic 6.0.8、Multi-Geth 1.9.2 のいずれかが必要でした。別のリポジトリに[チェーン状態のスナップショット](https://github.com/eth-classic/fork.nazgul.etc)が保存されています。

2019 年 10 月、リポジトリは [[mordor]] が後継となったことを記すように更新されました。
