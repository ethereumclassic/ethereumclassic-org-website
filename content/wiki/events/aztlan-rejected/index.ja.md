---
title: Aztlán アップグレードの中止
summary: EIP-2200 の問題で両方のテストネットが壊れた状態になったため、2020-02-26 のコア開発者コールは、Aztlán、その Phoenix 修正、テストネット用パッチを却下し、Phoenix を一から書き直すことに合意しました。
caption: EIP-2200 のバグで Aztlán は頓挫し、Phoenix はやり直しに。
translation: machine
---

Aztlán ([[ecip-1061]]) は EIP-1884 を含めずに EIP-2200 を ETC に導入し、[[mordor|Mordor]] と [[kotti|Kotti]] の両テストネットで有効になりました。その後、修正が次々と積み重なりました。2020-02-20、[[meowsbits]] はその一連の経緯を示しました。[[ecip-1078]] は EIP-2200 を EIP-1283 と EIP-1706 に差し替えました。Greg は go-ethereum、Multi-Geth、Parity で EIP-2200 の実装が間違っていると考え、各クライアントが修正されました。しかしその修正は「Kotti と Mordor を壊してしまう」ものだったため、[[ecip-1086]] がテストネット向けの特例を提案しました ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37))。

> こうして今では、EIP2200 が本来何をするはずだったのか、確かなことは誰にもわかりません

2020-02-21、[[talha-cross]] は「セキュリティと安定性への懸念から、そして phoenix の提案を一から書く作業に進むため」、3 つすべてを却下するプルリクエストを開きました ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297))。コールは 2020-02-26 の 13:00 UTC に Discord で開かれました ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/))。議事録には「aztlan (1061)、phoenix 修正 (1078)、テストネット修正 (1086) の却下におおむね合意」したこと、[[ecip-1088]] をラストコールに進めることについてラフコンセンサスが得られたこと、テストネットが「agharta チェーンに戻る」ことが記録されています ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298))。[[yaz-khoury]] は 15:16 UTC に却下をマージしました ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297))。新しい [[phoenix]] フォークは、その後メインネットのブロック 10,500,839 に設定されました ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298))。
