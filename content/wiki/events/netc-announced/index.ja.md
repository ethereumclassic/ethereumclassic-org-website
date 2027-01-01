---
title: Netc の発表
summary: 2026-03-06、Community Call 47 で、Diego LL が作った、Nethermind クライアントで Ethereum Classic と Mordor を動かすプラグイン Netc が紹介されました。
aliases: [Nethermind ETC プラグインの発表]
caption: Nethermind で ETC を動かすプラグイン。
translation: machine
---

Netc は [[nethermind-etc-plugin|Nethermind ETC Plugin]] の略称で、[[nethermind]] クライアントに Ethereum Classic と [[mordor]] のルールを教えるものです。[[diego-ll]] は 2026-03-06 の [[community-call-47]] に参加できず、議題用の近況報告を送り、その中でこのプラグインを紹介しました。

> ETC メインネットと Mordor に対応し、Ethash PoW、ECIP-1017 の報酬、ローカル/リモートマイニング、MESS の人為的ファイナリティを備えた、完全に動作するプラグインです。

この報告は、これを [マルチクライアント戦略](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260306_047.md) の一環として、Besu 向けのプラグインと並べて紹介しました。どちらも ETC のルールをクライアント本体のコードの外に置くため、ETC は少ない作業で各クライアントの新しいバージョンに追従できます。その前日、Besu は組み込みの ETC 対応を外した 26.2.0 をリリースしていました ([[besu-drops-etc]])。

Netc という名前が使われるようになったのは後のことです。[Community Call 65](https://github.com/ethereumclassic/community-calls/blob/main/calls/20261228_065.md) の議題では、Wasp devnet のこのプラグインをこの名前で呼んでいます。
