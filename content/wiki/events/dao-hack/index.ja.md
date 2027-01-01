---
title: The DAO から資金が流出
summary: リエントランシーのバグを突かれ、約 360 万 ETH が The DAO から子 DAO へ移されました。
caption: リエントランシーのバグで、約 360 万 ETH (と ETC) が The DAO から流出。
aliases: [The DAO のハッキング]
location: オンライン
translation: machine
---

2016-06-17、ブロック 1718497 以降、攻撃者は The DAO の分割関数をその内部から再帰的に呼び出し、各トランザクションで何度も ether を回収しました。The DAO にあった ether のおよそ 3 分の 1 にあたる約 360 万 ETH が、`0x304a554a310c7e546dfe434669c62820b7d83490` の子 DAO に移りました ([Wikipedia](https://en.wikipedia.org/wiki/The_DAO))。

子 DAO のルールにより、資金は約 27 日間ロックされました。Ethereum Foundation は同日の投稿で、引き出しを阻止するソフトフォークを「ロールバックは一切なしで」提案しました ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability))。サービス拒否の欠陥によってソフトフォークは頓挫し、Foundation は代わりにハードフォークをリリースしました。2016-07-20 のブロック 1,920,000 で実施された [[dao-fork]] です。これを採用しなかったチェーンは、Ethereum Classic として存続しました。
