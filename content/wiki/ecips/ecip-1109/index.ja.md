---
title: Spiral の EVM とプロトコルのアップグレード
summary: Spiral ハードフォークの Meta ECIP。2024-02-05 にブロック 19,250,000 で、PUSH0 などの Shanghai の EVM の変更を ETC に取り入れました。
aliases: [ECIP-1109]
translation: machine
---

Christos Ziogas、[[diego-ll]]、[[meowsbits]] は、いずれも [[etc-cooperative]] に所属し、2023-05-10 に ECIP-1109 を作りました。Ethereum の [[shanghai]] アップグレードから 4 件の EIP を採用します。EIP-3651 (COINBASE のウォーム化)、EIP-3855 (PUSH0 オペコード)、EIP-3860 (initcode のサイズ上限とガス計量)、EIP-6049 (SELFDESTRUCT の非推奨の告知) です。

プルーフ・オブ・ステークに依存する EIP-4399 (PREVRANDAO) と EIP-4895 (ビーコンチェーンからの引き出し) は除外しています。ETC の 0x44 オペコードは、引き続きブロックの難易度を返します。

Mordor は 2023 年 11 月、ブロック 9,957,000 でこの変更を有効にしました。メインネットは 2024-02-05 01:37 UTC にブロック 19,250,000 で続き、対応を含むリリースは [[core-geth]] v1.12.17 でした。同じブロックで、[[ecip-1110]] に基づいて MESS が停止されました。この ECIP のステータスは Final です。
