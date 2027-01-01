---
title: ETC のプルーフ・オブ・ワークのアルゴリズムを Keccak256 に変更
summary: ETC の Etchash プルーフ・オブ・ワークを、DAG のない Keccak-256 に置き換える提案。2019 年から議論され、合意に至らないまま 2022-05-20 に取り下げられました。
aliases: [ECIP-1049]
translation: machine
---

Alexander Tsankov は、2019 年 1 月の 51% 攻撃の後、同月に ECIP-1049 を開きました。Bob Summerwill が共著者として記載されています。これは Ethash (後の Etchash) を、DAG のない Keccak-256 に置き換えるものです。本文は、別のアルゴリズムにすれば ETC 専用のマイニング基盤が育ち、Ethereum から借りたハッシュパワーを持ち込みにくくなり、コントラクトはすでに備わっている `keccak256` でブロックヘッダーを検証できるようになると主張しています。

この提案は、[2022-02-23 のコア開発者コール](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results)を含め、何年にもわたって議論されました。Bob Summerwill は、進行中の作業がないこと、明確な合意がないこと、Ethereum がプルーフ・オブ・ステークに移行する前の好機を逃したことを理由に、[PR 486](https://github.com/ethereumclassic/ECIPs/pull/486) で取り下げました。この PR は 2022-05-20 にマージされました。2020 年の素の SHA3-256 版である [[ecip-1095]] は、ECIP-1049 に取って代わられたとしています。
