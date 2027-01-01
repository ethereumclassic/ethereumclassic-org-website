---
title: IOHK が Mantis を再始動
summary: 2020-12-09、IOHK は Mantis v3.2.1 と新しい Mantis ウォレットを公開しました。これは、ETC 向けにチェックポイントとトレジャリーの原型を試作した 3 回の復活リリースの最後にあたります。
caption: チェックポイントとトレジャリーを備えて IOHK の Scala クライアントが復活。
translation: machine
---

[[iohk-mantis]] は 2020-12-09 の 10:56 UTC に v3.2.1 を公開しました。これは「ETC ネットワーク向けのトレジャリーとチェックポイントの試作版を作る、Mantis 復活リリース 3 段階シリーズの 3 番目」でした ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v.3.2.1))。第 1 段階の v3.0.0 は 2020-10-22 に出ています ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v3.0.0))。

Niamh Ahern による IOHK の投稿は、クライアント、メインネット、Sagano、Mordor 向けの GUI 版 [[mantis-wallet-wallet]]、フォーセット、エクスプローラーを挙げ、「Charles Hoskinson の基調講演」がある Crowdcast の発表イベントを案内しました。また、「信頼された権限者がチェックポイントを発行するブロックを選べる」チェックポイント ([[ecip-1097]]) と、試作版トレジャリー ([[ecip-1098]]) を説明しました ([IOHK](https://iohk.io/en/blog/posts/2020/12/09/the-new-mantis-bringing-security-and-stability-to-the-ethereum-classic-ecosystem-1/))。

> この提案では、既存のマイニング報酬の 80% をマイナーに、20% を試作版トレジャリーのスマートコントラクトに分配することを想定しています。

ECIP-1098 は後に取り下げられました ([[ecip-1098-withdrawn]])。2025 年、[[chippr-robotics]] はコードをフォークして [[fukuii]] としました。その README には、IOHK は「Ethereum Classic ネットワーク向けの Scala クライアントとして Mantis を構築し、その後放棄した」とあります ([GitHub](https://github.com/chippr-robotics/fukuii))。
