---
title: Astor テストネット
summary: ECIP-1049 で提案されたマイニング方式の変更である Keccak-256 のプルーフ・オブ・ワークを試すための実験的テストネット。チェーン ID 212 で、2021 年から Hyperledger Besu が 2023 年に削除するまで同クライアントに含まれていました。
translation: machine
---

Astor は、Ethash の代わりに Keccak-256 (SHA3) でマイニングするテストネットでした。これは [[ecip-1049]] が提案する変更です。[Mordor のローンチ投稿](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)は、これを 2019 年の ETC テストネットの 1 つとして挙げています。

> 2019 年ジェネシス、SHA3 プルーフ・オブ・ワーク、対応クライアントなし、実験的テストネット

Hyperledger Besu は 2021-03-14 に、チェーン ID 212 で、ECIP-1049 をジェネシスブロックから有効にした Astor の設定を追加しました ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017))。Keccak マイニングのための Core-Geth のプルリクエストには、ネットワーク ID とチェーン ID が 212 の Astor の設定が含まれていましたが、マージされずに閉じられました ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369))。2022-02-23 のコア開発者コールの記録は、作業の状況を次のように述べています。

> Astor への対応はすでに Besu に統合されている。core-Geth 向けのプルリクエストもある (Astor でのブロックのマイニングにも成功した) が、統合できるほどきれいにするには多少の設計の見直しが必要である。

Besu は、2023-01-02 にマージされた 23.1.0 で、Ropsten、Kiln、Shandong とともに Astor を削除しました。変更履歴はこれらを非推奨ネットワークと呼び、今後はユーザーがジェネシスファイルを用意する必要があるとしています ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869))。ECIP-1049 はメインネットに至ることなく 2022-05-20 に取り下げられ、ethereum-lists のレジストリは現在、チェーン ID 212 を無関係なネットワークに割り当てています ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json))。
