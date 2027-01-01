---
title: MESS (Modified Exponential Subjective Scoring) の無効化
summary: Ethereum がプルーフ・オブ・ステークに移行した後、Spiral のフォークブロックであるブロック 19,250,000 で、Core-Geth の MESS (ECBP-1100) をデフォルトで停止しました。
aliases: [ECIP-1110, ECBP-1110]
translation: machine
---

[[meowsbits]] は、2023-09-17 に ECIP-1110 を書きました。MESS ([[ecip-1100]]) は、深いチェーン再編成への一時的な防御として 2020 年に追加されました。当時は、はるかに大きな Ethereum の Ethash のハッシュレートが ETC に向けられる恐れがありました。ECIP は、2022 年 9 月に Ethereum がプルーフ・オブ・ステークに移行した後は、残る互換ハッシュレートのおよそ 85% を ETC が占めるようになったため、主観的なチェーン選択規則を残すコストが、それで防げるリスクを上回ると主張しています。

MESS は、[[spiral]] とともにメインネットではブロック 19,250,000 で、Mordor ではブロック 10,400,000 で、デフォルトで無効化されました。[[core-geth]] v1.12.17 はこの変更とともに、上書き用のフラグ `--override.ecbp1100-deactivate` を備えています。MESS を実装したクライアントは Core-Geth だけだったため、他のクライアントに変更は必要ありませんでした。ECIP-1100 はこの ECIP により Replaced となり、この ECIP のステータスは Active です。
