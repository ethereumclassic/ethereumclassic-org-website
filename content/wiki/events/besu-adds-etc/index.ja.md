---
title: Hyperledger Besu が ETC に対応
summary: 2019-11-08 から 2019-11-15 にかけて、Hyperledger Besu は ChainSafe による Ethereum Classic 向けのプルリクエスト 4 件をマージし、2019-11-20 の Besu 1.3.5 でリリースしました。
caption: Java 製クライアントが ChainSafe の ETC 対応をマージ。
translation: machine
---

2019-09-10、[[bob-summerwill]] は、[[etc-cooperative]] が「Hyperledger Besu のコードベースに Ethereum Classic 対応を実装するため、ChainSafe に資金を提供している」と発表しました ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24))。コードは [[chainsafe]] のブランチで Edward Mack が書きました。2019-11-08 にマージされた PR 176 は、「classic ネットワークと kotti テストネットの設定の読み込み」と、DAO フォークのブロックに対するピアの検証機能を追加しました ([PR 176](https://github.com/besu-eth/besu/pull/176))。続いて ETC の各フォークが取り込まれました。[[die-hard|DieHard]] (ECIP-1010 と ECIP-1015) は 2019-11-12 ([PR 177](https://github.com/besu-eth/besu/pull/177))、ECIP-1017 の金融政策を含む [[gotham]] は 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178))、[[atlantis]] は 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)) にマージされました。

2019-11-20 に公開された Besu 1.3.5 は、この 4 件すべてを「edwardmack に感謝」の言葉とともに掲載しました ([release](https://github.com/besu-eth/besu/releases/tag/1.3.5))。[[donald-mcintyre]] は後に、「ETC Cooperative が Hyperledger Besu 本体のソフトウェアへの ETC 対応の統合に資金を出したため、Core Geth のように本体から派生した下流版ではありません」と書いています ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained))。
