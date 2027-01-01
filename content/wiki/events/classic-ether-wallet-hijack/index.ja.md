---
title: Classic Ether Wallet のドメインが乗っ取られる
summary: 2017-06-29、攻撃者はウェブホストの 1&1 を言いくるめて classicetherwallet.com を引き渡させ、それを使って秘密鍵を盗みました。報告された被害は 30 万ドル近い ETC に上ります。
caption: 攻撃者がウォレットのドメインを奪い、利用者の鍵を複製。
translation: machine
---

2017-06-29 の 23:00 BST (22:00 UTC) ごろ、何者かがドイツのウェブホスト 1and1 のカスタマーサポートに電話し、Classic Ether Wallet の所有者を装って、ドメイン登録の管理権を手に入れました。そしてドメインを自分のサーバーに向けました ([IBTimes](https://www.ibtimes.co.uk/classic-ether-wallet-has-been-hacked-do-not-use-it-send-currency-1628479))。乗っ取られたサイトは、「ユーザーが入力した秘密鍵をコピーしてハッカーに送るコード」を実行していました ([Threatpost](https://threatpost.com/classic-ether-wallet-compromised-via-social-engineering/126657/))。

2017-06-30 の 01:23 UTC (ツイートの ID に埋め込まれた時刻) に、@eth_classic アカウントは「*警告*」として、ウォレットのサイトが「乗っ取られた」と考える理由があり、「使わないでください!!」と投稿しました。数時間後、ETC チームは Cloudflare でドメインをブラックリストに登録させ、訪問者にはフィッシングの警告が表示されるようになりました ([BleepingComputer](https://www.bleepingcomputer.com/news/security/classic-ether-wallet-hacked-users-report-massive-losses/))。チームは IBTimes に「Classic Ether Wallet のコードには何も問題はありませんでした。ソーシャルエンジニアリング攻撃でした」と語りました (IBTimes)。

被害者は、自分の資金が送られた先のアドレスを共有しました。ある人は 800 ETC (14,500 ドル)、別の人は 201 ETC (3,600 ドル) を失いました。BleepingComputer は、報告された事例の合計を 30 万ドル近い ETC とし、少額のトランザクションで多数のアカウントに移されたと伝えています (BleepingComputer)。2017-06-29 より前に作成された鍵は、このサイトに近づかなかった利用者にとっては安全なままでした (IBTimes)。
