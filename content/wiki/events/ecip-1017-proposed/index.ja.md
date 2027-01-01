---
title: ECIP-1017 の金融政策の提案
summary: 2016-11-20、Matthew Mazur は ECIP-1017 を作成しました。ETC のブロック報酬を 5,000,000 ブロックごとに 20% 減らし、供給量の上限を 2 億 1070 万 ETC 以下とするものです。
caption: 5M20 の発行スケジュールが提案される。
translation: machine
---

[[matthew-mazur]] は 2016-11-20 に [[ecip-1017]] を作成し ([ECIP-1017](https://ecips.ethereumclassic.org/ECIPs/ecip-1017))、翌日の 05:35 UTC に ethereumproject の ECIPs リポジトリでプルリクエスト 20 として提出しました ([GitHub](https://github.com/ethereumproject/ECIPs/pull/20))。当時の ETC は、ブロックごとに固定の 5 ETC とアンクル報酬を支払っており、この仕組みは「永久に続くことになっている」ものでした。提案はチェーンを 5,000,000 ブロックの時代に分け、新しい時代に入るたびにすべての報酬を 20% 減らすため、時代 2 のブロック報酬は 4 ETC になります。すべてのブロックに永久に 2 つのアンクルが含まれたとしても、供給量は 2 億 1070 万 ETC を超えません ([ECIP-1017](https://ecips.ethereumclassic.org/ECIPs/ecip-1017))。

この提案は、供給スケジュールをめぐる議論から生まれました。2016-10-31、[[carlos-graterol]] は Snaproll による以前の 2 つの案を示しました。300 万ブロックごとに 10% 減らす案と、600 万ブロックごとに 20% 減らす案で、どちらも 2 億 1,000 万 ETC 近くを上限とするものです ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-31-monetary-policy))。2016-11-22 のニュースレターは、「@Snaproll による」提案が「ECIP-1017 として正式に公開された」と知らせ、Slack の #monetary_policy チャンネルを案内しました ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-11-22-newsletter))。このプルリクエストは 2017-01-19 にマージされました ([GitHub](https://github.com/ethereumproject/ECIPs/pull/20))。
