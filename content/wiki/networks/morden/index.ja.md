---
title: Morden Classic テストネット
aliases: [Morden, Morden Classic]
summary: 2015 年に始まった Ethereum の最初のプルーフ・オブ・ワークのテストネット。Classic 側では Morden Classic として稼働を続け、2020 年の Phoenix アップグレードでコミュニティのサポート対象から外れました。
translation: machine
---

Morden は、2015 年に Ethereum と同時に立ち上げられたプルーフ・オブ・ワークのテストネットで、Ethash でマイニングしていました。[Mordor のローンチ投稿](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)は、その歴史を簡潔に記録しています。

> 2015 年に Ethereum とともにジェネシス、Ethash プルーフ・オブ・ワーク、2016 年に開始ノンス `2**20` の問題、2017 年に Ethereum Foundation が放棄、2017 年に Morden Classic

Ethereum Foundation が手を引いた後、Ethereum Classic のクライアントは、チェーン ID 62、ネットワーク ID 2、Morden Ether (TETC) というコインを持つ Morden Classic として運用を続けました ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json))。Geth Classic では `geth --testnet`、Parity Ethereum では `parity --chain morden` で動かしました。Multi-Geth は対応したことがありません ([eth-classic/morden](https://github.com/eth-classic/morden))。

ETC のアップグレードは、メインネットより先に Morden で実施されました。[[atlantis]] は 2019 年 7 月にブロック 4,729,274 で ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054))、[[agharta]] は 2019-11-13 にブロック 5,000,381 で有効化されました ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056))。

2019-10-04 の [[mordor]] のローンチは、これを置き換えるためのものでした。その後、[[ecip-1088]]、すなわち [[phoenix]] アップグレードがサポートを終了しました。

> Geth Classic クライアントと Morden テストネットはいずれも、今後コミュニティによるサポートを受けず、_Phoenix_ アップグレードも適用されない。

2021 年 10 月には、チェーンをアーカイブしたい人向けに 2 つのブートノードが公開されました。README は、その最後の設定を認識できるクライアントとして OpenEthereum v3.2.6、Parity Ethereum v2.7.2、Classic Geth v6.1.12 を挙げ、ゼロでない開始ノンスのために Geth、Multi-Geth、Core-Geth は同期できないと注記しています ([eth-classic/morden](https://github.com/eth-classic/morden))。
