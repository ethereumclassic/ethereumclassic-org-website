---
title: Atlantis の EVM とプロトコルのアップグレード
summary: Atlantis の Meta ECIP。2019-09-12 にブロック 8,772,000 で、Spurious Dragon と Byzantium の EVM の変更を ETC に取り入れました。
aliases: [ECIP-1054]
translation: machine
---

## 仕様の内容

ECIP-1054 は [[meowsbits]] が書き、2019-02-11 に作られました。Spurious Dragon と Byzantium のアップグレードから 10 件の Ethereum 改善提案を有効にしました。その中には、ステートトライのクリア (EIP-161)、コントラクトコードのサイズ上限 (EIP-170)、`REVERT`、`RETURNDATASIZE`、`RETURNDATACOPY`、`STATICCALL` の各オペコード、`alt_bn128` とべき乗剰余のプリコンパイル、レシートのステータスコード (EIP-658)、アンクルを計算に含める難易度調整 (EIP-100) があります。

仕様では、有効化ブロックを [[kensington|Kensington]] で 100、[[kotti]] で 716,617、[[morden|Morden]] で 4,729,274、ETC メインネットで 8,772,000 と定めました。ECIP-1066 は、メインネットでの 2019-09-12 の有効化を [[atlantis]] ハードフォークとして記録しています。この ECIP のステータスは Final です。
