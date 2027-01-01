---
title: Geth のバグで ETC チェーンが分裂
summary: 2021-09-03、1 週間前に Ethereum を分裂させた go-ethereum のコンセンサスバグが Ethereum Classic も分裂させ、未修正の Core-Geth v1.12.0 ノードとハッシュレートの約 20% が誤ったチェーンに取り残されました。
aliases: [CVE-2021-39137]
caption: Geth の脆弱性で、未修正の Core-Geth ノードが少数派チェーンに。
translation: machine
---

Geth の EVM にあったメモリ破壊のバグ CVE-2021-39137 により、脆弱なノードは細工されたトランザクションに対して異なる状態ルートを計算しました。このバグは 2021-08-27 ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)) に Ethereum のブロック 13107518 で悪用され、少数派チェーンが分裂しました ([GitHub advisory](https://github.com/advisories/GHSA-9856-9gg9-qcmq))。[[core-geth]] は同じ日に v1.12.1 で修正を公開し、このリリースは「対応するすべてのネットワークの重大なセキュリティ脆弱性を修正する」とされました ([Core-Geth](https://github.com/etclabscore/core-geth/releases/tag/v1.12.1))。そのプルリクエストは、この変更が「メインネットの分裂を引き起こした EVM の問題を修正する」と述べています ([Core-Geth](https://github.com/etclabscore/core-geth/pull/407))。

2021-09-03、この脆弱性の悪用が Ethereum Classic に及びました。[[stevan-lohja]] は「ETC メインネットのハッシュレートの約 20% が脱落した」と書き、それは未修正の Core-Geth v1.12.0 を使うマイナーとプールだと考えました。Core-Geth の運用者は v1.12.1 以降に移行する必要がありました。Hyperledger Besu の運用者はその必要がありませんでした。「この脆弱性は Go-Ethereum の配布版に固有のもの」だからです。[[blockscout]]、Ethercluster、[[expedition-explorer]] は正しいチェーンにとどまり、投稿の追記には、ネットワークは「Geth の脆弱性が悪用されてから 48 時間で回復した」と記されました ([Stevan Lohja](https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305))。1 日の発行量は 20.3k ETC に落ち込み、2 か月で最低となりました ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/))。
