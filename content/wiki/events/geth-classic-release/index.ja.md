---
title: Geth Classic のリリース
summary: 2026-07-04、上流の go-ethereum を最小限に改変したプルーフ・オブ・ワーク版フォークとして作られた新しい ETC クライアントの、初の安定版リリース Geth Classic v1.17.3-etc.1 が公開されました。
aliases: [Geth Classic v1.17.3-etc.1]
caption: 上流の go-ethereum からフォークした新しい ETC クライアント。
translation: machine
---

[[geth-classic]] v1.17.3-etc.1 は 2026-07-04 の 22:35 UTC に公開されました。プレリリースの扱いではない、このプロジェクト初のリリースです。これに先立つ 2026-03-31 にはプレリリース v1.16.8-etc.1 が出ており、2026-08-02 には v1.17.4-etc.1 が続きました ([releases](https://github.com/go-ethereum-classic/go-ethereum-classic/releases))。

[[diego-ll]] は 2026-06-26 の [[community-call-55]] でこのクライアントを紹介しました。彼はこれを、上流の go-ethereum から新たにフォークし、選んだリリースの上に「9 個ほど」のコミットを加えて、プルーフ・オブ・ワークと、金融政策やハードフォークの有効化ブロックといった ETC 固有の要素を再び組み込んだものだと説明しました。彼によれば、正しい仕様の拠りどころは [[core-geth]] です。go-ethereum が The Merge の後に削除したプルーフ・オブ・ワークのコードは、現在のアーキテクチャでコンパイルできるように復活させる必要がありました。彼は、将来的には core-geth を終了して Geth Classic に置き換えることもありうるが、core-geth の保守は続け、誰にも移行を強制しないと述べました。core-geth から Geth Classic への一方向のデータベース移行はテスト中でした ([Community Call 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md))。
