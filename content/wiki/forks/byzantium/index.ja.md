---
title: Byzantium
summary: Ethereum が REVERT、STATICCALL、zk 用のプリコンパイルを追加し、難易度ボムを延期して、ブロック報酬を 3 ETH に下げました。
caption: REVERT、STATICCALL、zk-SNARK 用のプリコンパイル。
translation: machine
---

Byzantium は、2017-10-16 に Ethereum のブロック 4,370,000 で有効化されました。`REVERT`、`RETURNDATASIZE`、`RETURNDATACOPY`、`STATICCALL` の各オペコード、`alt_bn128` 曲線演算とべき剰余のプリコンパイル、レシートのステータスコード、アンクルを数に入れる難易度の計算式を追加しました。EIP-649 は難易度ボムを延期し、ブロック報酬を 5 ETH から 3 ETH に減らしました。

Ethereum Classic は、2019-09-12 にブロック 8,772,000 の [[atlantis]] で、EVM とレシートの変更に加えて EIP-100 を採用しました ([[ecip-1054]])。EIP-649 は含まれませんでした。ETC はすでに [[defuse-difficulty-bomb]] でボムを取り除いており、報酬は [[ecip-1017]] に基づいて定めています。
