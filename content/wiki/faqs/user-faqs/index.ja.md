---
title: ユーザー向け FAQ
summary: Ethereum Classic を日々使ううえで助けがほしい人のためのよくある質問。
translation: machine
---

> ここで答えが見つからない場合は、ETC コミュニティの [Discord](/channels/) サーバーで質問してみてください。

ETC を送ったり受け取ったりしたい人、Ethereum Classic にデプロイされたアプリケーションを使いたい人、安全な使い方が気になる人のためのページです。

## Ethereum Classic (ETC) は Ethereum (ETH) と同じように使える? {#can-i-use-etc-like-eth}

はい。エンドユーザーから見た Ethereum Classic の動作は、Ethereum とほぼまったく同じです。使っているウォレット、アプリケーション、取引所などのサービスが Classic に対応しているかどうかだけ確認してください。

Ethereum Classic は技術的に Ethereum ととても近いため、ユーザーガイド、チュートリアル、手順解説の多くが両方のチェーンに当てはまります。そのため [Ethereum.org のコミュニティガイド](https://ethereum.org/en/learn/)を読むことを強くおすすめします。

MetaMask も Ethereum Classic で使えます。

## MetaMask で ETC を使うには? {#how-do-i-use-etc-with-metamask}

Ethereum Classic は [ChainList.org](https://chainlist.org/chain/61) のサイトから MetaMask に追加できます。独自の Ethereum Classic RPC ノードを使うよう MetaMask を手動で設定したい場合は、[MetaMask](/using-metamask-with-etc/) のガイドを見てください。

## MetaMask でハードウェアウォレットを使うと ETC が表示されないのはなぜ? {#hardware-wallet-etc-missing-in-metamask}

2022-10-25 から未解決の MetaMask の[既知の問題](https://github.com/MetaMask/metamask-extension/issues/16272)により、Ledger Live (およびほかの一部のハードウェアウォレット) で作った ETC が認識されません。回避するには、同じデバイスで設定した MetaMask のウォレットに Ledger Live から ETC を送ってください。

## 誤って ETC を ETH アドレスに送ってしまった。取り戻すには? {#recover-etc-sent-to-an-eth-address}

ステップ 1、あわてないでください。自分が管理している、または自分で作ったアカウントに送ったのであれば、資金はおそらく取り戻せます。

使っているソフトウェアや取引所によって復旧の方法はさまざまなので、ここですべてを挙げることはできません。「[サービス名] recover lost ETC」でオンライン検索してください。使っているサービスのサポート担当に連絡する必要があるかもしれません。

たとえば [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-) の場合です。

## MetaMask でトランザクションが失敗するのはなぜ? {#why-is-my-metamask-transaction-failing}

トランザクションが何度も作られるのを防ぐため、Ethereum Classic のトランザクションにはどれもナンス (nonce) という番号が含まれており、トランザクションを送るたびに 1 ずつ増えます。

特にガス代を低くしてトランザクションを送ると、トランザクションがメモリプールで止まってしまうことがあります。すると MetaMask は、その後のトランザクションに間違ったナンスを設定することがあります。

MetaMask に正しいナンスを使わせるには、[Blockscout](https://etc.blockscout.com/) で最後に成功したトランザクションのナンスを確認し、それに 1 を足して、[MetaMask でナンスを手動で設定](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/)します。カスタムナンスの欄はデフォルトでは表示されておらず、MetaMask のページにその表示方法が載っています。

## 自分の Ethereum Classic のトランザクションを見るには? {#how-to-view-my-transactions}

最も人気があり機能もそろった Ethereum Classic のエクスプローラーは [Blockscout](https://etc.blockscout.com/) ですが、[ブロックエクスプローラー](/explorers/)のセクションにはほかの選択肢もいくつかあります。

::see-also{ids="blockscout"}

## ETC はどうやって手に入れる? {#how-can-i-get-etc}

Ethereum Classic は主要な暗号資産[取引所](/exchanges/)のほぼすべてに上場しており、法定通貨で ETC を買ったり、ほかの暗号資産と交換したりできます。

ある程度新しいグラフィックカードを持っていれば、自分で[マイニング](/mining/)することもできます。

## Ethereum Classic で使うのにおすすめのウォレットは? {#which-wallet-to-use}

用途に応じて、さまざまな種類のウォレットがあります。詳しくは[ウォレット](/wallets/)のセクションを見てください。

## Ethereum Classic のネットワークではどんなアプリが動いている? {#what-apps-run-on-etc}

中央集権型取引所、DEX、DeFi、NFT、クロスチェーン・ブリッジなど、あらゆるものが動いています。詳しくは[サービス](/services/)のセクションを見てください。

## Ethereum Classic に DeFi はある? {#does-ethereum-classic-have-defi}

はい。Ethereum Classic には、小規模ながら成長している分散型金融のエコシステムがあります。最新情報は[金融](/apps/)のアプリカテゴリを見てください。

## ETC はステーキングできる? {#can-i-stake-my-etc}

いいえ。少なくともプルーフ・オブ・ステークのブロックチェーンと同じ意味ではできません。ETC はプルーフ・オブ・ワークのブロックチェーンなので、ネットワークのセキュリティに貢献する方法はステーキングではなくマイニングだけです。

ETC を貸し出して利回りを得られる[レンディング・プロトコル](/apps/)はあるかもしれませんが、それらは Ethereum Classic のプロトコル自体の一部ではなく、カウンターパーティリスクを伴います。

## Ethereum Classic が 51% 攻撃を受けたと聞いた。使っても安全? {#is-etc-safe-after-51-attacks}

2020 年、Ethereum Classic のハッシュレートは歴史的にとても低く、それが一連の 51% 攻撃につながりました。攻撃者はハッシュレートを借りて取引所に二重支払い攻撃を仕掛けたと見られ、取引所の損失は合計でおよそ 1,000 万ドル相当の ETC にのぼりました。

これを受けて、Ethereum Classic のクライアントと広いエコシステムは、取引所での承認時間の延長、ECIP-1099、MESS など、いくつもの対策を導入しました。これらの対策が取られて以降、51% 攻撃は起きていません。

さらに、2022 年に Ethereum がプルーフ・オブ・ステークに移行してから、ETC は GPU でマイニングできる最大のチェーンになり、最後の 51% 攻撃のときと比べてハッシュレートは 50 倍から 100 倍に増えました。そのため、もう一度 51% 攻撃を仕掛けるために借りられるハッシュレートの塊が存在する可能性はきわめて低くなりました。仮に存在したとしても、成功の保証もないまま、とても手の出ない費用がかかります。

すべてのプルーフ・オブ・ワーク型ブロックチェーンと同じく、51% 攻撃が起こりうることはプロトコルの設計に欠かせない一部です。時間がたち、Ethereum Classic がこのような攻撃を受けない状態が続くほど、関係者は 51% 攻撃が過去のものになったと確信を深められます。

いずれにせよ、51% 攻撃者が少額の保有者を狙っても経済的な意味はなく、あなたの ETC を「盗む」こともできません。攻撃者はふつう、出金を二重支払いする形で取引所を狙います。これまで取引所は比較的小規模なこうした攻撃を吸収でき、前述のとおり対策も導入してきました。

MESS はもうデフォルトでは有効になっていません。[[ecip-1110]] が [[spiral]] アップグレード (2024-02-05 のブロック 19,250,000) で Core-Geth の MESS を無効にしました。

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## ETC の入金に時間がかかるのはなぜ? {#how-many-confirmations}

2020 年の 51% 攻撃の後、一部の取引所は Ethereum Classic の入金に長い待ち時間を設けました。2020-08-08 には Coinbase が ETC の承認時間を約 2 週間に引き上げています。長い待ち時間は取引所を二重支払いから守りますが、ユーザーは入金が反映されるまで長く待つことになります。

ETC のハッシュレートはこれらの攻撃の後、50 倍から 100 倍に増えています。そのため、取引所には求める承認数を減らす余地があります。

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## ブロックチェーンとは? {#what-is-a-blockchain}

ブロックチェーンは、分散型データベースの特別な一種です。ブロックチェーンの最も大きな特徴は、誰もそれを支配していないことです! 管理を任せるために全員が信頼しなければならない相手がいません。だからトラストレスと呼ばれます。ユーザーは処理を _トランザクション_ として送り、トランザクションは _ブロック_ にまとめられ、ブロックがつながって _チェーン_ になります。

- [How does a blockchain work - Simply Explained](https://youtu.be/SSo_EIwHSd4)
- [Blockchain In 7 Minutes](https://youtu.be/yubzJw0uiE4)
- [Blockchain Technology for Dummies - Blockchain Explained Simply](https://youtu.be/2yJqjTiwpxM)
- [Blockchain Explained](https://youtu.be/QphJEO9ZX6s)

## イーサとは? {#what-is-ether}

イーサ (Ether) は Ethereum Classic のネイティブ暗号資産で、取引所では ETC というティッカーで取引されています。新しいイーサは、Ethereum Classic の EVM で実行されるトランザクションと計算を検証するマイナーへの報酬として生まれます。

イーサと ETC は、新しいスマートコントラクトの設置などの処理に支払うネイティブ暗号資産を指します。
[What is Ether and Ethereum?](https://youtu.be/fjnovGRQrRE)

## ガスとは? {#what-is-gas}

ガスは、スマートコントラクトのデプロイなど、トランザクションに必要な計算の量を測る単位です。どのトランザクションもガス代を ETC で支払うため、スパムが抑えられ、ネットワークの資源が配分されます。

- [Ethereum Gas Explained](https://youtu.be/hQ78FVSv-vs)
- [Ether vs Gas difference | Programmer explains](https://youtu.be/cZ0rYWJzeow)
- [Gas Price and Transaction Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
