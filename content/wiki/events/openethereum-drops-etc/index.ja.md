---
title: OpenEthereum と Multi-Geth が ETC への対応を終了
summary: 2020-07-16、OpenEthereum は Ethereum Classic を削除するプルリクエストをマージし、Multi-Geth は 2020-07-31 に削除しました。今後の ETC のフォークに追従できるクライアントは Core-Geth と Besu になりました。
caption: ETC ノードの大半を動かしていた 2 つのクライアントがチェーンを離脱。
translation: machine
---

OpenEthereum の開発者 vorot93 は 2020-07-15 にプルリクエスト「Remove Ethereum Classic」を作成し、「ETC の関係者からの否定的な評判が続いていること」を理由に挙げ、「そろそろ離婚の時かもしれない」と結びました。[[wei-tang]] は同じ日にこれを承認し、Multi-Geth の ETC 対応も「非推奨にする手続き中」だと付け加えました。Georgi87 は Gnosis が「Ethereum メインネットに開発の力を集中できる」ようにと承認し、2020-07-16 の 16:54 UTC にマージされました。[[bob-summerwill]] は、このコードベースは「今も ETC のエンドユーザーの 50% 近くが使っている」と返信し、Cooperative は [[core-geth]] と Hyperledger Besu を推奨するとしました ([GitHub](https://github.com/openethereum/parity-ethereum/pull/11821))。OpenEthereum は 2020-07-21 に X でこれを発表しました ([OpenEthereum](https://x.com/OpenEthereumOrg/status/1285555754775322626))。

CoinDesk は ETC のノードを 615 と数え、そのうち OpenEthereum が 294、Multi-Geth が 131 で、425 が今後のフォークに追従できなくなるとしました。Besu は 3、Core-Geth は 187 でした ([CoinDesk](https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project))。Multi-Geth v1.9.18 は 2020-07-31 に ETC を削除し、Ethereum Classic は Phoenix で不変性という「中核の原則を破った」とし、「コミュニティの過度な有害さ」も指摘しました ([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.9.18))。[[attack-2020-08-a]] は同じ日に始まりました。OpenEthereum v3.1.0 は 2020-11-03 にコードから Classic を外しました ([GitHub](https://github.com/openethereum/openethereum/releases/tag/v3.1.0))。
