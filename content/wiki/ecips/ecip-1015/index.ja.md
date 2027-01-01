---
title: トランザクションスパム攻撃を緩和するための、IO 負荷の高い操作のガスコストの長期的変更
summary: 2016 年のスパム攻撃を受けて、IO 負荷の高いオペコードに対する EIP-150 のガス価格改定を ETC に取り入れました。2016-10-25 にブロック 2,500,000 で、Gas Reprice フォークにより有効化されました。
aliases: [ECIP-1015]
translation: machine
---

2016 年 10 月、Ethereum と Ethereum Classic はともに、価格が低すぎるオペコードを使ってノードの同期とブロック処理を遅らせるトランザクションスパムに見舞われました。Ethereum は [[tangerine-whistle]] のブロック 2,463,000 で EIP-150 を導入して対応しました。[[cody-burns]] が書き、2016-10-25 に作られた ECIP-1015 は、同じガスの変更を ETC 独自の手続きのもと、別のブロックで採用しました。

フォークは 2016-10-25 にブロック 2,500,000 で有効になりました。[告知](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)は、ノード運用者に Classic geth か Parity を動かすよう求めました。Ethereum Foundation の geth 1.4.18 は、ETH のフォークブロックで `--oppose-dao-fork` フラグを正しく処理できなかったためです。これは DAO の分裂後、ETC にとって最初のハードフォークでした。[[gas-reprice]] を参照してください。
