---
summary: Nethermind クライアントに ETC メインネット (チェーン 61) と Mordor への対応を追加するプラグイン。--config classic で実行します。
aliases: [Nethermind ETC Plugin]
translation: machine
---

Netc は Nethermind ETC Plugin です。C# で書かれた Ethereum クライアント [Nethermind](https://github.com/NethermindEth/nethermind) に、Ethereum Classic と Mordor の規則を追加します。各リリースは、プラグイン単体と、Linux、macOS、Windows 向けの Nethermind 同梱版で提供されます。

バージョン v2.3.0.2 は、Nethermind 2.3.0 を基に 2026-12-09 にリリースされました。ETC メインネットの 2 件のコンセンサスのエラーを修正しており、リリースノートはすべてのメインネットノードにアップグレードを推奨しています。`classic` と `mordor` の設定は snap 同期を使い、JSON-RPC を 127.0.0.1:8545 で提供します。

マイナーは `eth_getWork` と `eth_submitWork` で接続します。Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) の規則は `forks/wasp` ブランチにあり、まだどのリリースにも含まれていません。コマンドは[PQAI のページ](/pqai/#nethermind-etc-plugin)にあります。
