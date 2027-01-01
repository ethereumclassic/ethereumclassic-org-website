---
title: Agharta の EVM とプロトコルのアップグレード
summary: Agharta の Meta ECIP。2020 年 1 月にブロック 9,573,000 で、CREATE2 を含む Constantinople と Petersburg のオペコードを ETC に取り入れました。
aliases: [ECIP-1056]
translation: machine
---

## 仕様の内容

ECIP-1056 は [[meowsbits]] と [[wei-tang]] が書き、2019-03-25 に作られました。3 件の Ethereum 改善提案、すなわちビットシフト命令 (EIP-145)、`CREATE2` オペコード (EIP-1014)、`EXTCODEHASH` オペコード (EIP-1052) を有効にしました。Petersburg にならい、Ethereum が取り下げた `SSTORE` の正味ガス計算の変更は含めていません。

仕様では、有効化ブロックを [[morden|Morden]] で 5,000,381、[[mordor]] で 301,243、[[kotti]] で 1,705,549、ETC メインネットで 9,573,000 と定めました。メインネットのブロックは、[[agharta]] ハードフォークとして 2020-01-12 に採掘されました。この ECIP のステータスは Final です。
