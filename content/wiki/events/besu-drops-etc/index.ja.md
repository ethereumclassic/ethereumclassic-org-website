---
title: Besu が Ethereum Classic の対応を終了
summary: 2026-03-05 にリリースされた Besu 26.2.0 は、Ethereum Classic と Mordor の対応を削除しました。これに先立ち、2025-12-12 の 25.12.0 ではプルーフ・オブ・ワークとともに非推奨とされていました。
caption: Besu 26.2.0 が Classic と Mordor の対応を削除。
translation: machine
---

Besu のメンテナーは 2024-09-24 に、プルーフ・オブ・ワークのコンセンサスが「整理と非推奨化の対象」になると発表し、残したい人にはプラグインを推奨しましたが、「そうしたプラグインを作ることは約束しない」としました ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu))。2025-11-18 には、ETC メインネット (ネットワーク ID 61) と Mordor (ネットワーク ID 7) の削除を示す issue が立てられました。そこでは「Ethereum Classic のネットワークで Besu に頼っているユーザーはいない」ことが前提とされていました ([issue 9460](https://github.com/besu-eth/besu/issues/9460))。2025-12-12 のリリース 25.12.0 は、Classic と Mordor の対応を非推奨としました ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0))。

削除はプルリクエスト 9671 で 2026-02-09 にマージされました ([PR 9671](https://github.com/besu-eth/besu/pull/9671))。Besu 26.2.0 は 2026-03-05 にこれを出荷し、破壊的変更の項目に「Besu の ETC Classic 対応は削除されました。これには Mordor と Spiral を含む、ETC に関連するすべてのハードフォークが含まれます」と記載しました ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0))。Besu は 2019 年から ETC に対応していました ([[besu-adds-etc]])。

Besu の ETC 対応は、プラグインの [[besu-etc-plugin]] で継続されました。その最初の安定版 26.6.1-etc は、Besu 26.6.1 をベースに 2026-07-03 に公開されました ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc))。
