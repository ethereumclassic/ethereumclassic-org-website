---
title: 実行クライアントの仕様の整合 (Olympia ハードフォーク)
summary: ETC クライアントが採用する Cancun、Prague、Osaka の実行層の EIP を列挙した草案。手数料市場、blob、プルーフ・オブ・ステーク関連の変更は除いています。
aliases: [ECIP-1121]
translation: machine
---

ECIP-1121 は、「Ethereum Classic Community」を著者として 2025-12-14 に作られました。ECIP-1111 から 1120 までの Olympia の選択肢の一式に対する、実行層の締めくくりを自称しています。

Ethereum の [[cancun]]、[[prague]]、[[fusaka]] の各アップグレードから、プルーフ・オブ・ステークや blob を必要としない EIP を列挙しています。その中には、一時ストレージ (EIP-1153)、MCOPY (EIP-5656)、EIP-6780 の SELFDESTRUCT の変更、BLS12-381 と secp256r1 のプリコンパイル (EIP-2537、EIP-7951)、set-code トランザクション (EIP-7702)、状態に保存する過去のブロックハッシュ (EIP-2935)、CLZ オペコード (EIP-7939)、eth_config RPC メソッド (EIP-7910) があります。EIP-4844 などの blob の EIP は先送りし、ビーコンチェーンの EIP は省き、EIP-1559 と EIP-3198 は手数料市場の ECIP に任せています。

ETC ブログの 2026-03-30 付の手数料市場に関する投稿は、これを「おおむね異論のない」もので、トレジャリーの議論とは別に進められると述べています。有効化ブロックは TBD で、ステータスは Draft です。[[ecip-1130]] は、より絞った内容で同様の範囲を扱っています。
