---
title: 開発者向け FAQ
summary: Ethereum Classic に貢献したい人や、その上でアプリケーションを作りたい人のためのよくある質問。
translation: machine
---

> ここで答えが見つからない場合は、ETC コミュニティの [Discord](/channels/) サーバーで質問してみてください。特に ETC Discord の `#dev-general` チャンネルが役に立つはずです。

Ethereum Classic の上でアプリケーションやプロトコルを作る方法を知りたいですか? このページはそんなあなたのためのものです。

## ETC ではどんなアプリケーションを作れる? {#what-can-i-build-on-etc}

ETC はチューリング完全な EVM を使っているので、マルチシグから DeFi、NFT まで、思い描くどんなスマートコントラクトの仕組みでも ETC にデプロイできます。Ethereum にデプロイできるアプリケーションは、すべて Ethereum Classic にもデプロイできます。

ほかのチェーンの中には、特定のアプリケーションやトランザクションを検閲してきた歴史を持つものもあります。アプリケーションを、停止も検閲も第三者の干渉もなく、プログラムしたとおりに動かしたいなら、Ethereum Classic へのデプロイを検討してください!

Ethereum Classic にデプロイされたアプリの例は、[アプリ](/apps/)のセクションで見られます。

## アプリを書くときの ETH と ETC の違いは? {#eth-vs-etc-for-app-developers}

コントラクトを書くうえでの違いはありません。Ethereum と同じ開発ツールとプログラミング言語 (特に Solidity) を使えます。

Ethereum との主な違いは、ETC のアプリのエコシステムが異なることです。そのため、直接やり取りできるデプロイ済みのコントラクトも異なります。Ethereum 上の既存の資産とつなぐ必要がある場合は、ラップされた資産や[クロスチェーン・ブリッジ](/apps/)を使うか、それらの資産の独自版をデプロイすることも検討できます。

## Ethereum Classic 向けのアプリケーションを開発するには? {#how-to-develop-apps}

Classic へのデプロイに役立つチュートリアルとツールは、[開発ガイド](/development-guides/)のセクションと[開発](/development/)のセクションにあります。

## Ethereum Classic のブロックチェーンにデプロイするには? {#how-to-deploy-to-etc}

まず、コントラクトのデプロイにかかるガス代を払うための ETC を手に入れます。あとは、Ethereum のネットワーク (Chain ID 1) ではなく、Ethereum Classic のネットワーク (Chain ID 61) にデプロイすることを確かめるだけです。

::see-also{ids="mainnet"}

## ETC へのデプロイに使える公開 RPC エンドポイントはある? {#are-there-public-rpc-endpoints}

はい。自分で Ethereum Classic のノードを動かし、同期し、保守したくない場合は、無料で使える公開エンドポイントがいくつもあります。

[RPC エンドポイント](/rpc-endpoints/)のセクションと [ChainList.org](https://chainlist.org/chain/61) を確認してください。

## Ethereum Classic で開発するための資金は得られる? {#can-i-get-funding}

ETC での開発を後押しするプログラムはこれまでにいくつかありました。その一つが [ETC Grants DAO](/etc-grants-dao/) で、2022 年 7 月に BITMAIN と ANTPOOL が 1,000 万ドルの拠出を約束しました。ETC Cooperative は 2024 年末に離れ、それ以降は BITMAIN が運営しています。計画に組み込む前に、そのプログラムが申請を受け付けているか確認してください。

Ethereum Classic には中央集権的な財源がないため、プロジェクトへの貢献はすべて外部から支えられています。貢献者が提供する時間や、第三者からの資金によるインセンティブもその一部です。

## Ethereum Classic のプロトコル開発を手伝うには? {#how-to-help-protocol-development}

プロトコルのアップグレードの提案は [ECIP](/ecips/) のプロセスで提出できます。クライアントのコードベースの保守を手伝いたい場合は、関わりたい[クライアント](/clients/)の GitHub リポジトリを訪ねてください。

::see-also{ids="ecip-1000"}
