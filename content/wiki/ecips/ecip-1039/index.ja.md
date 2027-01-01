---
title: 金融政策の端数処理の仕様
summary: 第 2 期以降の ECIP-1017 のブロック報酬とアンクル報酬をクライアントがどう丸めるかを定め、すべてのクライアントが同じ額を支払い、チェーンが分裂しないようにします。
aliases: [ECIP-1039]
translation: machine
---

ETCDEV の meowsbits は 2017 年 11 月に ECIP-1039 を書きました。クライアントチームが、[[ecip-1017]] の金融政策の本文は 2 通り以上に解釈できることに気づいたためです ([go-ethereum issue 352](https://github.com/ethereumproject/go-ethereum/issues/352)、[Parity issue 6523](https://github.com/paritytech/parity/issues/6523))。

この規則では、期ごとに丸めるのではなく、期のブロック報酬を `eraBlockReward * 4^era / 5^era` として一度だけ切り捨てます。アンクルを取り込んだことへの報酬は、すでに丸めた当選者の報酬の 1/32 で、アンクルごとに丸めます。本文は、反復して丸める方法との差が最初に現れるのは第 22 期であることを示しています。

適用されるのは第 2 期からで、第 2 期は 2017-12-11 の [[gotham]] アップグレードによりブロック 5,000,000 で始まりました。ステータスは Final です。
