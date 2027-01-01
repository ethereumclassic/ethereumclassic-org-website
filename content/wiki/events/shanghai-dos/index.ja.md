---
title: 上海の DoS 攻撃が ETC に波及
summary: 2016-09-22 から、EXTCODESIZE など価格の低すぎるオペコードを使ったスパムトランザクションが Ethereum、次いで ETC を遅くしました。ETC は 2016-10-25 の初のハードフォークでこれらの価格を改定しました。
caption: 安価なオペコードへのスパムで両チェーンのノードが停滞。
translation: machine
---

2016-09-22、Ethereum Foundation の [[jeffrey-wilcke]] はマイナーに「ネットワークが攻撃を受けている」と伝えました。攻撃のトランザクションは、1 ブロックあたり約 50,000 回 EXTCODESIZE オペコードを呼び出していました。ガスはわずかしかかからないのに、ノードはディスクから状態を読み込む必要があり、一部のブロックは処理に長い時間がかかりました ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack))。[[christian-seberino]] は、攻撃は上海の開発者会議の頃に始まり、EXTCODESIZE、EXTCODECOPY、BALANCE、SLOAD、CALL、SUICIDE などの価格の低すぎる命令を使って数週間続き、やがて ETC も同じように攻撃されたと書いています ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service))。

[[arvicco]] は 2016-10-17 に、この 1 週間で両方のネットワークが「ほとんど使えない」状態になったと書きました。同期は遅くなって停止し、有効なトランザクションはブロックに入るまで長く待たされ、Parity と Geth のフルノードはクラッシュしました。クライアントの修正でできることには「限りがある」ため、ETC には操作の価格を改定するハードフォークが必要でした。一方 Ethereum は、自身のフォーク [[tangerine-whistle]] にブロック 2,463,000 を選びました ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork))。

ETC のフォーク [[gas-reprice]] は、2016-10-25 の 04:06 UTC に採掘されたブロック 2,500,000 で有効になりました ([Blockscout](https://etc.blockscout.com/block/2500000))。プロジェクトのブログは、ネットワークの分裂はなかったと報告しました ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork))。
