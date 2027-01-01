---
title: Atlantis
summary: 2019-09-12 にブロック 8,772,000 で実施された ETC のアップグレード。REVERT、STATICCALL、レシートのステータスコードをはじめとする Spurious Dragon と Byzantium の変更を追加しました。
caption: Byzantium の EVM の変更を導入。
translation: machine
---

Atlantis は、未導入だった Ethereum の Spurious Dragon と Byzantium の変更を Ethereum Classic にもたらしました。meowsbits による [[ecip-1054]] の仕様に従い、2019-09-12 にブロック 8,772,000 で有効化されました。

有効になった EIP は 10 件です。Spurious Dragon からは、状態トライの整理 (EIP-161) とコントラクトコードのサイズ上限 (EIP-170) が取り入れられました。Byzantium からは、`REVERT`、`RETURNDATASIZE`、`RETURNDATACOPY`、`STATICCALL` の各オペコード、`alt_bn128` とべき剰余のプリコンパイル、レシート内のトランザクションステータスコード (EIP-658)、アンクルを数に入れる難易度調整 (EIP-100) が取り入れられました。

Constantinople の機能は、これらの変更を単独でテストできるように意図的に外されました。それらは後に [[agharta]] で導入されました。メインネットに先立ち、Atlantis は 2019 年 6 月と 7 月に [[kensington|Kensington]] のブロック 100、[[kotti]] の 716,617、[[morden|Morden Classic]] の 4,729,274 で実施されました。

告知はこちらです。[Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/)。
