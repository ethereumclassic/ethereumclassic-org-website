---
title: Multi-Geth が Ethereum Classic に対応
summary: 2018-04-02、複数のネットワーク向けの go-ethereum フォークである multi-geth の開発者が Ethereum Classic へのアルファ対応を発表し、2018-04-08 のリリース v1.8.4 で提供しました。
caption: 複数ネットワーク向けの go-ethereum フォークが ETC のアルファ対応を追加。
translation: machine
---

2018-04-02、Reddit アカウントの ellaismer は r/EthereumClassic で、「別のブロックチェーンプロジェクトの開発者」である自分たちのチームが multi-geth を作ったと伝えました。これは「Ethereum Foundation 版からフォークした go-ethereum クライアントで、上流の変更を忠実に追い、複数の Ethereum ネットワークに対応することを目指す」ものでした。投稿には「Ethereum Classic ネットワークへのアルファ対応を追加した」とありました。ETC への対応はまだリリースに含まれていなかったため、テストする人はソースからビルドし、`--classic` フラグを付けて実行しました ([Reddit](https://www.reddit.com/r/EthereumClassic/comments/88y77k/multigeth_a_goethereum_client_with_support_of/))。

2018-04-08 にはリリース v1.8.4 が続き、「Ethereum Classic ネットワークへの実験的な対応」が記されました ([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.8.4))。プロジェクトの README は、メンテナーとして Code Shelter、[[godel-labs]]、[[wei-tang]] を挙げています ([GitHub](https://github.com/multi-geth/multi-geth))。

2020-03-05、[[etc-core]] は「この 1 年間」Multi-Geth を保守してきたが、今は「Multi-Geth から差別化しつつあるクライアント」である [[core-geth]] を保守していると書きました。そして「私たちの Multi-Geth のリリースを使っているユーザーは、Core-Geth に移行してください」と呼びかけました ([ETC Core](https://medium.com/etc-core/core-geth-a-distribution-of-go-ethereum-with-many-flavors-a80fc29ca17a))。現在の Multi-Geth の README には、メンテナーが「ETC への対応を非推奨にするという難しい決断をした」とあります ([GitHub](https://github.com/multi-geth/multi-geth))。[[openethereum-drops-etc]] を参照してください。
