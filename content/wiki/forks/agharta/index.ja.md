---
title: Agharta
summary: 2020-01-12 にブロック 9,573,000 で実施された ETC のアップグレード。Constantinople の CREATE2、EXTCODEHASH、ビットシフトのオペコードを追加し、EIP-1283 の SSTORE の変更は含みません。
caption: Constantinople の変更を導入。CREATE2 もここから。
translation: machine
---

Agharta は、Ethereum の Constantinople アップグレードの EVM オペコードを Ethereum Classic にもたらしました。meowsbits と Wei Tang による [[ecip-1056]] の仕様に従い、2020-01-12 にブロック 9,573,000 で有効化されました。

有効になった EIP は 3 つです。EIP-145 はビットシフト命令を、EIP-1014 は `CREATE2` オペコードを、EIP-1052 は `EXTCODEHASH` を追加します。あわせて Ethereum の Petersburg の変更も取り込みました。これは、リエントランシーの問題が見つかった後に EIP-1283 の `SSTORE` の正味ガス計測を取り下げたものです。

先にテストネットで実施されました。[[morden|Morden Classic]] は 2019-11-13 にブロック 5,000,381 で、Mordor は 2019-11-20 に 301,243 で、Kotti は 2019-12-11 に 1,705,549 で切り替わりました。

告知はこちらです。[Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/)。
