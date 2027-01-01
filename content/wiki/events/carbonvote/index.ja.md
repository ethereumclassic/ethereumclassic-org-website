---
title: Carbonvote でハードフォークがデフォルトに
summary: 2016-07-16 のブロック 1,894,000 で集計された Carbonvote のコイン投票は、DAO ハードフォークに賛成が約 396 万 ETH、反対が 58 万 ETH で、Geth はフォークをデフォルトにしました。
caption: コイン投票により DAO フォークがデフォルトで有効に。
translation: machine
---

2016-07-15、[[jeffrey-wilcke]] は [[ethereum-foundation]] のブログに、「コミュニティのツールである carbonvote を使って Geth のデフォルトのフォーク設定を決める」と書き、投票はブロック 1894000 で集計するとしました ([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/))。フォークは Christoph Jentzsch の 2016-07-14 の仕様に従うもので、この仕様はブロック 1920000 で The DAO とその子 DAO の ether を引き出し用コントラクトに移します ([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703))。保有者は YES か NO のアドレスに 0 ETH のトランザクションを送ることで投票し、送信元アドレスにあるすべての ether が数えられました ([Carbonvote](http://www.carbonvote.com/))。

ブロック 1894000 は 2016-07-16 の 06:20 UTC に採掘されました ([Blockscout](https://etc.blockscout.com/block/1894000))。Carbonvote の表示は、YES が 3,964,371 ETH、NO が 577,899 ETH でした ([Carbonvote](http://www.carbonvote.com/))。Wikipedia は、投票率を供給量 82,054,716 ETH の 5.5%、賛成を 87% とし、賛成票の 4 分の 1 が単一のアドレスからだったとしています ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic))。同日 16:31 UTC にリリースされた Geth 1.4.10 は、設定が選ばれていない場合に「多数票に従い、フォークの支持をデフォルトにする」ものでした ([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10))。Parity 1.2.2 も 17:03 UTC に、ハードフォークを「デフォルトで有効」にして続きました ([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2))。

ETC プロジェクトの創設時の投稿は、この投票を「念入りに隠された、フォーク推進派の」投票と呼び、結果を保有者の 19% が反対したものと読み取りました ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/))。フォークは 4 日後に [[dao-fork]] として実施されました。
