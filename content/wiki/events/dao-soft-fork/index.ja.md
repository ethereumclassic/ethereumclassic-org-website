---
title: The DAO ソフトフォークの提案と撤回
summary: 2016-06-24、Geth 1.4.8 と Parity 1.2.0 により、マイナーは DAO の資金を凍結するソフトフォークに投票できるようになりました。2016-06-28 にサービス拒否の欠陥が判明した後、投票はブロック 1,800,000 で不成立となりました。
aliases: [DAO Wars ソフトフォーク]
caption: DAO 資金の凍結をめぐってマイナーが投票し、DoS の欠陥で断念。
translation: machine
---

2016-06-24、Péter Szilágyi はコードネーム「DAO Wars」の Geth 1.4.8 を発表し、Parity 1.2.0 にも同様の仕組みがあると述べました。`--dao-soft-fork` を付けて Geth を起動したマイナーはブロックのガス上限を「π 百万に向けて」引き下げ、それ以外のマイナーは 470 万に維持しました。判定となるブロック 1800000 のガス上限が 400 万以下であれば、更新されたクライアントは、すべての DAO を対象に資金を放出する DAO のトランザクションを阻止し、少数のホワイトリストのアカウントだけが資金を返還できるようになる仕組みでした ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma))。Coinfox は、「これがきちんとテストされたとは思えません」と述べた Reddit ユーザーの言葉を引用しました ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix))。

2016-06-28、Tjaden Hess、River Keefer、Emin Gün Sirer はサービス拒否の攻撃経路を示しました。このフォークの下では、DAO に触れるトランザクションは「実行に失敗するが、ガスは課金されない」というものです ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/))。同日、Felix Lange によるセキュリティ警告は、マイナーに geth 1.4.7、またはフラグを付けない 1.4.8 を動かすよう伝えました ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork))。2016-06-30 の 16:38 UTC に採掘されたブロック 1,800,000 のガス上限は 4,712,388 だったため、フォークは有効になりませんでした ([Blockscout](https://etc.blockscout.com/block/1800000))。

ethereumclassic.org の年表は、マイナーが「すぐにそれを使わないと決め」、残る選択肢は「物議を醸すハードフォーク」になったと述べています ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/))。それが [[dao-fork]] となりました。
