---
title: ETC が ProgPoW を却下
summary: 2019-11-21 のコア開発者の通話で、ECIP-1070 ProgPoW の却下についておおむねの合意が得られ、Keccak-256 を提案する ECIP-1049 は結論が出ませんでした。
caption: コア開発者は ProgPoW を却下し、Keccak は結論を持ち越し。
translation: machine
---

この通話は 2019-11-21 の 13:00 UTC に ETC の Discord で開かれ、[[ecip-1049]] (SHA-3)、[[ecip-1070]] (ProgPoW)、Ethash の維持の 3 つの選択肢を検討しました。議事録で [[yaz-khoury]] は「ETH に明確なシグナルを送って却下すべきだ」と述べています。Greg は「上流のクライアントには実装されているので、少なくとも検討はすべきだ」と述べ、Alex は ProgPoW は「継続的に調整し続ける必要があり、巨大なセキュリティホールだ」と述べ、[[wei-tang|Wei]] は「将来認めるための開かれた手続き」を求めました。結果は「却下することでおおむね合意するが、誰かが推進するなら草案に戻すことは可能」というものでした。Keccak-256 については、議事録に「まだ結論なし」と記されています ([issue 174](https://github.com/ethereumclassic/ECIPs/issues/174))。

ECIP-1070 を Rejected にする Khoury のプルリクエストは、同じ日の 17:13 UTC にマージされました ([PR 193](https://github.com/ethereumclassic/ECIPs/pull/193))。AMBCrypto は、[[bob-summerwill]] が「将来起こりうる訴訟」を指摘した以前のブログ投稿を引用しました。IfDefElse の背後にいる匿名の開発者が、貢献者ライセンス契約に署名しようとしなかったためです。[[etc-labs]] の CEO である Terry Culver は、メールで AMBCrypto に「ETC はマイニングアルゴリズムの変更を検討していない」と伝えました ([AMBCrypto](https://eng.ambcrypto.com/ethereum-classic-rejects-progpow-while-sha-3-gains-majority-support/))。
