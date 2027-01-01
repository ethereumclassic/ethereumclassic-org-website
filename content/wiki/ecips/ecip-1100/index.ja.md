---
title: MESS (Modified Exponential Subjective Scoring)
summary: MESS は、2020 年 8 月の攻撃の後、ノードが深いリオーグに耐えられるようにした 2020 年の Core-Geth の規則です。2024 年の Spiral のブロックで ECIP-1110 により停止されました。
aliases: [ECIP-1100, ECBP-1100, MESS]
translation: machine
---

meowsbits は、2020 年 8 月の 51% 攻撃の後、2020-09-09 に MESS を提案しました。その土台は、ECIP に引用されている 1 つの原則です。

> 小さなリオーグは正常で健全なものであり、大きなリオーグは疑わしい。

MESS を動かすノードは、提案されたチェーンの区間と自分の区間を、合計難易度と共通の祖先からの経過時間によって比較します。競合する区間が長く隠されていたほど、ノードが切り替えるにはより多くの追加の難易度が必要になります。約 10 分未満のリオーグには影響しません。これは Vitalik Buterin の Exponential Subjective Scoring を改変したもので、コンセンサス規則は変えません。そのため ECBP として提出され、ハードフォークは不要でした。

MESS は messnet というテストネットワークで、次いで Mordor で実証されました。[[core-geth]] は、2020-10-11 に到達したブロック 11,380,000 でメインネットの MESS を有効にしました ([[mess-on]])。これを実装したクライアントは Core-Geth だけでした。2024 年 2 月、[[ecip-1110]] はブロック 19,250,000 の [[spiral]] フォークで MESS を無効にし、ECIP-1100 のステータスは Replaced に変わりました。
