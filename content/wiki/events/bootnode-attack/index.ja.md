---
title: ブートノード攻撃で Core-Geth が緊急パッチ
summary: 2026-03-18、不正な形式の ECIES ハンドシェイクによって ETC のブートノードをクラッシュの繰り返しに陥らせる攻撃への緊急パッチとして、Core-Geth v1.12.21 (Aegis) がリリースされました。
caption: Core-Geth v1.12.21 がブートノードのクラッシュ攻撃を修正。
translation: machine
---

[[core-geth]] v1.12.21 は Aegis と名付けられ、2026-03-18 の 23:26 UTC に「Ethereum Classic のブートノードに対して進行中の攻撃に対処する緊急パッチ」として公開されました。悪意のある P2P トラフィックが、ECIES ハンドシェイクの処理における入力検証の欠落を突き、「ノードが再起動のたびにクラッシュを繰り返す」状態を引き起こしていました。このリリースは上流の go-ethereum の修正 3 件をチェリーピックしたもので、暗号文の最小長の訂正、相手の公開鍵が想定の曲線上にあるかの確認、RLPx ハンドシェイクメッセージの 2 KB 上限が含まれます。コンセンサスの変更はありませんでした ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21))。

前のリリースの v1.12.20 は 2024-06-10 のものでした ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20))。go-ethereum は、このクラッシュ (CVE-2026-22862) の勧告を 2026-01-13 に、不正な曲線の欠陥 (CVE-2026-26315) の勧告を 2026-02-18 に公開していました ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h)、[GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8))。

ethereumclassic.com のセキュリティ監査ページによると、この系列は「21 か月間セキュリティ保守がされていなかった」状態で、etclabscore のメンテナーは攻撃の報告から約 5 時間後に、ETC のコア開発者が非公開で開示していた修正をもとに v1.12.21 を出しました。また、既知の CVE が 4 件未対応のまま残ったとしています。その後、2026-03-28 に v1.12.22 が、2026-09-14 に ethereumclassic/core-geth から v1.13.0 がリリースされました ([Core-Geth security audits](https://ethereumclassic.com/build/clients/core-geth-security-audit))。
