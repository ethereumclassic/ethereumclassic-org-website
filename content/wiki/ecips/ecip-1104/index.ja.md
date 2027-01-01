---
title: Mystique の EVM とプロトコルのアップグレード
summary: Mystique ハードフォークの仕様。2022 年 2 月にブロック 14,525,000 で、EIP-1559 の手数料焼却を除いた Ethereum の London の変更を ETC に取り入れました。
aliases: [ECIP-1104]
translation: machine
---

Cody Burns は、2021-07-28 に ECIP-1104 を書きました。London からは、SELFDESTRUCT のガス払い戻しをなくして SSTORE の払い戻しを減らす EIP-3529 と、コードが 0xEF バイトで始まる新しいコントラクトを拒否する EIP-3541 を取り入れます。

EIP-1559 と BASEFEE オペコード (EIP-3198) は除外しています。ベースフィーの焼却が [[ecip-1017]] の金融政策と相いれないためです。ETC はすでに難易度ボムを取り除いていたので、EIP-3554 の難易度ボム延期も除外しています。有効化ブロックは Mordor で 5,520,000、Kotti で 5,578,000、メインネットで 14,525,000 で、メインネットでは 2022-02-12 に [[mystique]] が有効化されました。この ECIP は、実装するクライアントとして Core-Geth と Hyperledger Besu を挙げています。この ECIP のステータスは Final です。
