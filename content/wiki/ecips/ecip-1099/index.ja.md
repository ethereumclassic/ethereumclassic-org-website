---
title: エポック長の調整
summary: Etchash。Ethash のエポック長を 60,000 ブロックに倍増して DAG の増大を遅らせるもので、Thanos フォークのブロック 11,700,000 で有効化されました。
aliases: [ECIP-1099, Etchash]
translation: machine
---

Luke Williams (iquidus) は、[[ecip-1043]] に代わる案として、2020-09-10 に ECIP-1099 を書きました。Ethash は 30,000 ブロックごとに DAG を大きくします。2020 年の終わりごろには DAG は 4 GB 近くに達し、まもなく 4 GB の GPU がネットワークから締め出されるところでした。ECIP-1099 は、従来のシードのスケジュールを保ったままエポック長を 60,000 ブロックに倍増し、DAG のサイズを減らして増加速度を半分にします。変更後のアルゴリズムは Etchash と呼ばれます。

これは 2020-11-28 にブロック 11,700,000 (エポック 390) で、Mordor ではブロック 2,520,000 で、[[thanos]] ハードフォークにより有効化されました。プルーフ・オブ・オーソリティのテストネットである Kotti は、変更の必要がありませんでした。Core-Geth と Hyperledger Besu がこれを実装し、ETC Labs の go-etchash ライブラリと open-etc-pool がマイニング向けに対応しました。この ECIP のステータスは Final です。
