---
title: Mordor テストネット
summary: Ethereum Classic の主要なテストネット。チェーン ID 63 のプルーフ・オブ・ワーク Etchash チェーンで、Morden、Kensington、Nazgul に代わるものとして 2019 年 10 月に立ち上げられました。
translation: machine
---

Mordor は 2019-10-04、すべての ETC クライアントが対応するフェアローンチの Ethash プルーフ・オブ・ワークのテストネットとして発表され、[[morden|Morden]]、[[kensington|Kensington]]、[[nazgul|Nazgul]] の各テストネットを置き換えることを目的としていました ([ローンチ投稿](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch))。ジェネシスブロックの日時は 2019-10-03 22:31 UTC です ([ブロック 0](https://etc-mordor.blockscout.com/block/0))。現在はメインネットと同じく Etchash でマイニングしており、ETC のアップグレードは [[mainnet]] に届く前に Mordor で有効化されます。

コインは Mordor Ether (METC) で、有志のフォーセットから配布されるか、Core-Geth の `geth --mordor --mine` でローカルにマイニングします ([テストネットガイド](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor))。ETC Cooperative が公開エンドポイント `https://rpc.mordor.etccooperative.org` を運営し、[[0xrpc]]、[[etc-network-info]]、[[thirdweb]]、[[blockscout-api-rpc|Blockscout]] はキー不要のエンドポイントを提供しています。[[tatum]]、[[swiftnodes]]、[[getblock]]、[[routemesh]] は、無料キーまたは厳しいレート制限のもとで Mordor に対応しています。Blockscout は[エクスプローラー](https://etc-mordor.blockscout.com)を運営しています。ethereum-lists に掲載されているフォーセットは [HebeSwap](https://easy.hebeswap.com/#/faucet) と [faucet.mordortest.net](https://faucet.mordortest.net) です。設定は [github.com/mordortestnet](https://github.com/mordortestnet) にあります。

引退したプルーフ・オブ・オーソリティのテストネット [[kotti]] は、2023 年 7 月に Core-Geth が削除するまで Mordor と並行して稼働していました。
