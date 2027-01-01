---
title: OpenEthereum и Multi-Geth прекращают поддержку ETC
summary: 2020-07-16 в OpenEthereum приняли pull request об удалении Ethereum Classic, а 2020-07-31 его удалил Multi-Geth, после чего следовать будущим форкам ETC могли клиенты Core-Geth и Besu.
caption: Два клиента, на которых работало большинство узлов ETC, покидают сеть.
translation: machine
---

Разработчик OpenEthereum vorot93 открыл 2020-07-15 pull request «Remove Ethereum Classic», сославшись на «продолжающуюся негативную огласку со стороны участников ETC» и закончив словами «Возможно, пришло время развестись». [[wei-tang]] одобрил его в тот же день, добавив, что поддержка ETC в Multi-Geth тоже «сейчас сворачивается». Georgi87 одобрил его, чтобы Gnosis могла «сосредоточить усилия по разработке на Ethereum Mainnet», и в 16:54 UTC 2020-07-16 изменение было принято. [[bob-summerwill]] ответил, что эту кодовую базу «всё ещё используют почти 50% конечных пользователей ETC» и что Cooperative будет рекомендовать [[core-geth]] и Hyperledger Besu ([GitHub](https://github.com/openethereum/parity-ethereum/pull/11821)). OpenEthereum объявила об этом в X 2020-07-21 ([OpenEthereum](https://x.com/OpenEthereumOrg/status/1285555754775322626)).

CoinDesk насчитал 615 узлов ETC, из них 294 на OpenEthereum и 131 на Multi-Geth, так что 425 не стали бы следовать будущим форкам. На Besu было три, а на Core-Geth 187 ([CoinDesk](https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project)). Multi-Geth v1.9.18 удалил ETC 2020-07-31, заявив, что Ethereum Classic в Phoenix «нарушил свой основной принцип» неизменяемости, и указав на «чрезмерную токсичность сообщества» ([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.9.18)). В тот же день началась [[attack-2020-08-a]]. OpenEthereum v3.1.0 убрал Classic из своего кода 2020-11-03 ([GitHub](https://github.com/openethereum/openethereum/releases/tag/v3.1.0)).
