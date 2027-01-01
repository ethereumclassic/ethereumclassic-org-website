---
title: ETC で MetaMask を使う
summary: Chainlist またはカスタムネットワークの登録で Ethereum Classic のネットワーク (Chain ID 61) を MetaMask に追加し、ETC を保有して ETC のアプリを使う方法。
translation: machine
---

MetaMask のネットワーク設定でカスタムネットワークを追加します。一覧から利用可能なメインネットの RPC を選び、保存前に設定を確認してください。以下の画面は 2021 年のものです。

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (任意): `ETC`
- Block Explorer URL (任意): `https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> この記事は [Etherplan が作成しました](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/)。Ethereum Classic のチュートリアル、理論、暗号資産の概念についてもっと知りたい場合は、[etherplan.com](https://etherplan.com) を見てください。

## ステップ 1: MetaMask にログインする

まずはログインして MetaMask のロックを解除します。

![ステップ 1](./01.png)

## ステップ 2: 最初の画面を確認する

いつもの最初の画面が表示されます。この場合、デフォルトのネットワークは Ethereum (ETH) で、アカウントもいつもどおり表示されます。ほかのネットワークを使うと、最後に使ったネットワークが、MetaMask のロックを解除したときのデフォルトとして表示されます。

私の場合、最初のネットワークとして Ethereum が表示されており、ETH アカウント `0x48c1...EfF3` の残高はゼロです。

![ステップ 2](./02.png)

## ステップ 3: ネットワークのドロップダウンメニューを開く

次に、ネットワークのドロップダウンメニューを開きます。デフォルトのネットワークが表示されているバーをクリックすれば開けます。

上の画像のとおり、デフォルトのネットワークの一覧は Ethereum のメインネットと、よく使われるテストネットです。

「Local Host 8545」は、自分のマシンで Ethereum のノードを動かしている場合の、そのノードへの接続です。

「Custom RPC」は、カスタムネットワーク (この場合は ETC) を追加するための選択肢です。

「RPC」は「remote procedure call (リモートプロシージャコール)」の略で、プログラムが離れたマシン上のほかのプログラムを呼び出すために、マシン同士が使うプロトコルを指す言葉です。

![ステップ 3](./03.png)

## ステップ 4: Custom RPC を選ぶ

次に「Custom RPC」をクリックします。

![ステップ 4](./04.png)

## ステップ 5: 新しいネットワークのフォームを確認する

「Custom RPC」を選ぶと、ネットワークを追加するためのフォームが表示されます。上部にセキュリティのメッセージがあり、使いたい新しいネットワークを入力するための 5 つの空欄の項目があります。

- Network Name: 追加したいネットワークの名前。
- New RPC URL: 追加したいネットワークの RPC の URL。
- Chain ID: 追加したいネットワークにトランザクションを送り、宛先を指定するための ID。
- Currency Symbol (任意): 追加したいネットワークの通貨の記号。たとえば「ETH」は Ethereum の記号、「ETC」は Ethereum Classic の記号です。
- Block Explorer URL (任意): MetaMask には、ネットワークごとにアカウントの履歴、送った新しいトランザクション、残高を確認するためのブロックチェーン・エクスプローラーへのリンクがあります。ここには、追加したいネットワークのブロックエクスプローラーを入れます。

![ステップ 5](./05.png)

## ステップ 6: Ethereum Classic のネットワーク情報を入力する

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (任意): `ETC`
- Block Explorer URL (任意): `https://etc.blockscout.com`

## ステップ 7: ネットワークのドロップダウンメニューで Ethereum Classic を確認する

ETC を追加すると、ネットワークのドロップダウンメニューの一覧に加わっているのがわかります。

![ステップ 7](./07.png)

## ステップ 8: ETC でも同じアカウントが表示される

アカウントを開くと、ETH のアカウントと同じであることに気づくはずです。私の場合、同じ `0x48c1...EfF3` のアカウントです。

これは ETH と ETC が同じアカウントの形式を使っているためで、Ethereum のアカウントは Ethereum Classic でも使えます。

実際、ETH のアカウントの残高はゼロでしたが、同じアカウントでも Ethereum Classic では 1 ETC の残高が表示されています。このデモのために、Ethereum Classic のネットワークでこのアカウントに 1 ETC を送ったからです。

ネットワークのバーには ETC のネットワークが表示され、残高も「ETC」の記号で表示されていることにも注目してください。

![ステップ 8](./08.png)

## ステップ 9: 同じアカウントで Ethereum に戻れる

両方のネットワークが同じアカウントの形式を使っているので、Ethereum のメインネットに戻れば、同じ番号の ETH のアカウントがまた表示されます。

![ステップ 9](./09.png)

## ステップ 10: 同じアカウントで Ethereum Classic に戻れる

ETC のネットワークを使うには、ネットワークのドロップダウンメニューでもう一度 Ethereum Classic を選ぶだけです。ETC の残高がまた表示されます。

![ステップ 10](./10.png)

//

ETC への投資と利用がうまくいくことを願っています!

---

**Code is Law**

## 現在のネットワークの詳細

上のスクリーンショットは 2021 年 3 月のもので、MetaMask のメニューはその後変わっています。MetaMask のサポートページでは、今は 2 つの方法が説明されています。1 つはネットワークの下にある「Add a custom network」です。もう 1 つは、Chainlist でウォレットを接続して「Add Chain」をクリックする方法です。MetaMask は Chainlist のデータを管理していないと注意しているので、承認する前に内容を確認してください。Chainlist の Ethereum Classic の項目は、Chain ID 61 (0x3d) と記号 ETC を使い、Blockscout のエクスプローラーとして https://etc.blockscout.com を挙げています。ステップ 6 の古い blockscout.com/etc/mainnet のアドレスは、そこに移りました。拡張機能で追加したネットワークは MetaMask Mobile には同期されないので、デバイスごとに ETC を追加してください。
