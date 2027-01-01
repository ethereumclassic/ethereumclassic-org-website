---
title: ECIP-1049 の Keccak 提案が撤回
summary: 2022-05-20、Bob Summerwill は、ETC のプルーフ・オブ・ワークを Etchash から Keccak-256 に移す提案 ECIP-1049 を、活発な作業と明確なコンセンサスがないことを理由に撤回しました。
caption: Keccak-256 への切り替えは撤回され、ETC は Etchash を継続。
translation: machine
---

[[bob-summerwill]] は 2022-05-20 に、Etchash を Keccak-256 に置き換える [[ecip-1049]] を撤回するプルリクエストを開きました。彼は 3 つの理由を挙げました。「数か月にわたり活発な作業がないこと」、「この機能の有効化について明確なコンセンサスがないこと」、そして「Ethereum の『The Merge』と、予想される ETC へのハッシュレートの大量流入の前に移行する機会も逃してしまったこと」です ([PR 486](https://github.com/ethereumclassic/ECIPs/pull/486))。ECIP 編集者の [[r0n1n]] は 21:35 UTC にこれをマージしました。その 2 分後、r0n1n は、ECIP を Rejected に移すために 2022-02-20 に自ら開いていた[プルリクエスト 465](https://github.com/ethereumclassic/ECIPs/pull/465) を閉じました。

著者は [[antsankov]] と Summerwill で、作成日は 2019-01-08 です ([ECIP-1049](https://ecips.ethereumclassic.org/ECIPs/ecip-1049))。コア開発者コール 22 で、Tsankov はチャンピオンを退き、Summerwill が引き継いで、本文を ECIP-1000 に沿った形にする時間が与えられました。コールの議事録は、「記録に残るコンセンサスの欠如」を「誰もが気づいていながら触れない大きな問題」と呼んでいます ([ethereumclassic.org](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results))。1 か月後、Ethash マイナーに向けた投稿は、このコールを通じてネットワークが「当面の間、ETChash マイニングアルゴリズムを引き続き支持することを公に示している」と述べました ([ethereumclassic.org](https://ethereumclassic.org/blog/2022-03-18-etc-welcomes-ethash-miners))。
