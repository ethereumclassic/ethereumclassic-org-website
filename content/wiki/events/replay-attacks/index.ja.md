---
title: 取引所をリプレイ攻撃が直撃
summary: 2016-07-20 の DAO フォーク以降、一方のチェーン向けに署名されたトランザクションがもう一方で再送され、Yunbi は 40,000 ETC を失ったと報告しました。
aliases: [リプレイ攻撃]
caption: 一方のチェーンの出金がもう一方にも複製される。
translation: machine
---

2016-07-20 の [[dao-fork]] の後、両方のチェーンは同じクライアントで動いていたため、一方に送信されたトランザクションはもう一方にも取り込まれる可能性がありました ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic))。2016-07-29、CoinDesk は、トレーダーが公開された手順で [[coinbase]] を使って「無料の」ETC を手に入れていると報じました。Yunbi は、リプレイの脆弱性で 40,000 ETC を失い、損失は自社で負担すると述べました。BTC-e は、ユーザーが資金を [[poloniex]] に移したことで自社の ETC の保有が空になったと述べ、「現状の ethereum classic は詐欺だ」と断じました。Poloniex と [[kraken]] は、ユーザーが両方のチェーンで送金しないように新しいアドレスを生成しました ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide))。

Ethereum の Go クライアントに携わっていた Zsolt Felföldi は CoinDesk に、「この 2 つのネットワークを分離することは、そもそも計画されていなかった」と語りました。[[arvicco]] は、フォークした側が「きれいな分離を実施する責任を負う」のであり、「まだコンセンサスにとどまっている側に負担を押し付ける」べきではないと述べました ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide))。[[bittrex]] の CEO である Bill Shihara は、「一部の取引所はリプレイ攻撃でユーザーのトークンを失った」と述べました ([CoinIdol](https://coinidol.com/ethereum-classic-war-at-the-cryptocurrency-exchanges/))。Bitcoinist が 2016-08-11 に報じた Reddit の AMA で、Coinbase のセキュリティチームの Rob-coinbase は、「約 4 万米ドル相当の ETC が私たちに対するリプレイ攻撃を受けた」が、顧客の分はすべて回収したと書きました ([Bitcoinist](https://bitcoinist.com/brian-armstrong-coinbase-ethereum/))。

ETC は 2017-01-13 の [[die-hard]] アップグレードで、トランザクションのリプレイを解決するように更新されました ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic))。
