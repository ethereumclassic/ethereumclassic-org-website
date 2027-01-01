---
title: Magneto の EVM とプロトコルのアップグレード
summary: Magneto ハードフォークの仕様。2021 年 7 月にブロック 13,189,133 で、型付きトランザクションやアクセスリストを含む Ethereum の Berlin の変更を ETC に取り入れました。
aliases: [ECIP-1103]
translation: machine
---

[[talha-cross]] (q9f) は、2021-02-09 に ECIP-1103 を書きました。この ECIP は Berlin の 4 件の EIP を Ethereum Classic に取り入れます。EIP-2565 (より安価な ModExp プリコンパイル)、EIP-2929 (トランザクション内で状態に初めてアクセスする際のガスの引き上げ)、EIP-2718 (型付きトランザクションのエンベロープ)、EIP-2930 (任意のアクセスリスト) です。

フォークは、Mordor でブロック 3,985,893、Kotti で 4,368,634、メインネットで 13,189,133 に予定されました。メインネットでは 2021-07-24 に [[magneto]] として有効化されました。この ECIP のステータスは Final です。
