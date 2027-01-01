---
title: Fusaka
summary: Ethereum が blob のデータサンプリング PeerDAS を追加しました。
caption: ノードがブロブのデータを全部ではなく抜き取りで確認する。
translation: machine
---

Fusaka (コンセンサスレイヤーでは Fulu、実行レイヤーでは Osaka) は、2025-12-03 の 21:49 UTC に Ethereum のブロック 23,935,694 で有効化されました。変更点は EIP-7607 にまとめられています。中心となるのは PeerDAS (EIP-7594) で、ノードは blob データをすべてダウンロードする代わりにサンプリングします。このほか、トランザクションごとのガス上限 2^24 (EIP-7825)、`MODEXP` の入力範囲の制限とガスコストの引き上げ (EIP-7823、EIP-7883)、10 MiB のブロックサイズ上限 (EIP-7934)、`CLZ` オペコード (EIP-7939)、secp256r1 のプリコンパイル (EIP-7951) があります。

Ethereum Classic は Fusaka を有効化していません。Draft の [[ecip-1121]] は提案中の [[olympia]] アップグレード向けのもので、ETC クライアント向けに EIP-7825、EIP-7883、EIP-7910、EIP-7934、EIP-7935、EIP-7939、EIP-7951 を挙げています。blob 関連の EIP は見送り、EIP-7917 はビーコン関連として除外し、eth/69 (EIP-7642) は総難易度を廃止するため除外しています。有効化ブロックは定めていません。
