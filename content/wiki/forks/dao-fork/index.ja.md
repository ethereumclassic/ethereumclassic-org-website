---
summary: 2016-07-20、Ethereum はブロック 1,920,000 で The DAO の ether を返金用コントラクトに移しました。ETC は、その状態変更を行わずに動き続けたチェーンです。
aliases: [分裂]
title: DAO フォーク
caption: Ethereum は The DAO の返金のために状態を書き換え、ETC はそれを拒否。
translation: machine
---

このチェーンにとってはフォークではありません。2016 年 6 月の [[dao-hack]] の後、Ethereum は 2016-07-20 にブロック 1,920,000 で不規則な状態変更を行うハードフォークを実施しました。The DAO とその子 DAO の残高、約 1,200 万 ETH を `0xbf4ed7b27f1d666546e30d74d50d173d20bca754` の WithdrawDAO コントラクトに移し、DAO トークン保有者は 100 DAO トークンにつき 1 ETH を取り戻せるようになりました。

フォークに従ったクライアントは新しい状態に切り替わりました。フォークを告知した Ethereum Foundation の投稿は、元のチェーンにとどまりたいユーザーに `--oppose-dao-fork` フラグを付けて実行するよう伝え、2 つのチェーン間でのトランザクションのリプレイに注意を促しました。変更されていない台帳を維持したマイナーとユーザーが、Ethereum Classic となりました。ETC のブロック 1,920,000 は普通のブロックであり、ETC はその 4 日後に Poloniex で取引が始まりました ([[etc-trading]])。
