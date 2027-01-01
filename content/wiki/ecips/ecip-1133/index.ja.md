---
title: フォーク 2 (Stinger) のフレームトランザクションとプロトコルのアップグレード
summary: Stinger ハードフォークの Meta ECIP の草案。フレームトランザクションとそれに必要な EIP を追加し、ETC のアカウントが耐量子署名に移行できるようにします。
aliases: [ECIP-1133]
translation: machine
---

[[cody-burns]]、[[diego-ll]]、[[istora-mandiri]] は、2026-12-05 に ECIP-1133 を作りました。[[stinger]] ハードフォークを定義するもので、このフォークは EIP-8141 のフレームトランザクションを、Ethereum が [[hegota]] で有効化する形で ETC に取り入れます。

フレームトランザクションでは、アカウント自身のコードか、プロトコル内の検証器がトランザクションを承認します。EIP-8141 は 2 つの検証器、secp256k1 と耐量子の leanSPHINCS 方式を定義しています。EIP-7851 はアカウントが自分の ECDSA 鍵を無効にできるようにするもので、この変更は元に戻せません。

残りの 10 件の EIP は、EIP-2780、EIP-7623、EIP-7708、EIP-7778、EIP-7825、EIP-7928、EIP-7976、EIP-8037、EIP-8038、EIP-8246 です。そのうち 8 件は、[[glamsterdam]] の一部である Ethereum の Amsterdam アップグレードのものです。

このフォークは [[ecip-1132|ECIP-1132]] と [[ecip-1131|ECIP-1131]] を必要とします。追随している Ethereum の草案がまだ変化しているため、著者らは Draft を抜けるまでに内容が変わると見込んでいます。Mordor とメインネットの有効化ブロックは TBD です。
