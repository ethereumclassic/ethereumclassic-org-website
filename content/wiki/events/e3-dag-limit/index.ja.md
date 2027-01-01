---
title: DAG の肥大化で Antminer E3 が ETC から脱落
summary: ETC が約 3.56 GB の DAG を持つ Ethash エポック 328 に達した 2020-02-21 から、Bitmain の 4 GB の Antminer E3 は ETC で約 180 MH/s から 30 MH/s に低下し、2020-03-17 の新しいファームウェアまでその状態が続きました。
caption: DAG が Antminer E3 の 4 GB のメモリを超える。
translation: machine
---

2020-02-21 の金曜日、[[2miners]] は自社の ETC プールで、[[antminer-e3|Antminer E3]] のリグが遅くなったという報告を受け始めました。この機器の定格は 180 MH/s ですが、ユーザーの環境では 30 MH/s しか出ず、「世界中のすべての Ethereum Classic (ETC) プールが同じハッシュレートの低下を報告」した一方、ETH のマイニングには影響がありませんでした。ETC はエポック 328、ETH は 318 でした。Bitmain のサポートは、「E3 マイナーは 4G のビデオカード」であり、その「DDR の容量は上限に達している」と回答しました ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/))。1 エポックは 30,000 ブロックなので、エポック 328 は 2020-02-21 の 22:41 UTC に採掘されたブロック 9,840,000 で始まりました ([Blockscout](https://etc.blockscout.com/block/9840000))。CoinGeek は ETC の DAG を推定 3.56 GB、Ethereum の DAG を 3.48 GB としました ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/))。

[[bitmain]] は 2020-03-17 に新しいファームウェアを公開し、2Miners がテストして、E3 が再び ETC をマイニングできることを確認しました ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/))。Cointelegraph の報道によると、2020-03-30 の Bitmain のブログ投稿は、このファームウェアが DDR メモリの使用を拡張し、E3 が対応できる最終的なブロック高をおよそ 11,400,000 として、2020 年 10 月ごろまで Ether で使えるようにすると述べていました ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update))。

2020 年 9 月、[[ecip-1099]] は「4GB の GPU は使えなくなりつつある」として、エポックの長さを 30,000 ブロックから 60,000 ブロックに倍増することを提案しました。メインネットでの有効化はブロック 11,700,000 に設定されました ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099))。これが [[thanos]] アップグレードです。
