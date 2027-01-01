---
title: Gas Reprice
summary: 2016-10-25 にブロック 2,500,000 で実施された ETC 独自の最初のハードフォーク。2016 年の IO 負荷の高いオペコードを狙ったスパム攻撃を止めるため、EIP-150 のガス価格改定を採用しました。
caption: 2016年のスパム攻撃を受けて、IO 系のオペコードを値上げ。
translation: machine
---

2016 年 10 月、Ethereum と Ethereum Classic の両方が、ノードにかかるコストをはるかに下回る価格のオペコードを使ったトランザクションスパムの攻撃を受けました。同期は遅くなり、正当なトランザクションはブロックに入るまで長く待たされました。Ethereum はブロック 2,463,000 の Tangerine Whistle でこれを修正しました。Ethereum Classic は、同じ EIP-150 のガスの変更を Cody W Burns が執筆した [[ecip-1015]] として採用し、2016-10-25 に独自のブロック 2,500,000 で有効化しました。

EIP-150 は `EXTCODESIZE`、`EXTCODECOPY`、`BALANCE`、`SLOAD`、`CALL`、`SELFDESTRUCT` のガスコストを引き上げ、呼び出し先に渡せるガスを残りの 63/64 に制限しました。この ECIP は調整作業、つまり Classic Geth と Parity のリリースをプール、取引所、ウォレットに届けることも対象としていました。

フォークはネットワークの分裂なしに完了しました。[[dao-fork]] 以降の Ethereum Classic で最初のプロトコルアップグレードでした。

告知はこちらです。[Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)](/blog/2016-10-17-gas-reprice-hard-fork/)。
