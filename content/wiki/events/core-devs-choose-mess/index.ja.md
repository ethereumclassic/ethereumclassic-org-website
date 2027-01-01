---
title: コア開発者コール 14 で MESS がテストへ
summary: 2020-09-25、コア開発者コール 14 は ECBP-1100 (MESS) を Mordor のテスト用ブロックとともに active に移しました。PirlGuard と VeriBlock は見送られ、Bitcoin とのマージマイニングとチェックポイントが議論されました。
aliases: [コア開発者コール 14]
caption: 数週間の攻撃対策コールを経て、MESS が Mordor へ。
translation: machine
---

2020 年 8 月の一連の攻撃 ([[attack-2020-08-c]] を含みます) の後、コア開発者は立て続けにコールを開きました。2020-08-13 のトレジャリーに関するコールでは、IOHK のトレジャリー提案が議題に上がりました ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-08-13-core-devs-call-treasury-discussions-initial/))。2020-08-20 と 2020-08-28 のコールでは、マイニングアルゴリズムの変更やその他の 51% 攻撃対策の提案が取り上げられました。2020-08-28 に RandomX は却下され、Keccak256 と SHA3 の提案はラストコールに移り、チェックポイント ([[ecip-1097]]) は IOHK が出席しなかったため見送られました ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/333))。[[etc-labs]] は、防御的マイニングと Permapoint という「ファイナリティ仲裁システム」からなる独自の計画を提示しました ([The Block](https://www.theblock.co/news/business/2020-08-20-etc-labs-strategy-51-pct-attacks-75437))。

コール 14 は 2020-09-25 の 16:00 UTC に開かれました。[[talha-cross]] が議事録を投稿しています。

> ECBP 1100 は "messnet" テストネットで実演され、テスト用の mordor のブロック番号とともに "active" に移ります。メインネットの判断はテストネットの進捗次第で、メインネットのブロック番号はまだありません

PirlGuard ([[ecip-1092]]) は「見送られ、賛成の発言をした人はいませんでした」。VeriBlock ([[ecip-1094]]) は翌週の発表まで見送られました。Bitcoin とのマージマイニング ([[ecip-1096]]) は議論されました。チェックポイントは「ハードフォーク、または任意でソフトフォークが必要で、委員会の信頼できる当事者を選ばなければならない」とされました ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions/))。[[ecip-1099]] は新しいブロック番号とともにラストコールにとどまりました ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/362))。MESS は 2020-10-11 にメインネットに導入されました ([[mess-on]])。
