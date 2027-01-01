---
title: OpenEthereum and Multi-Geth Drop ETC
summary: On 2020-07-16 OpenEthereum merged a pull request to remove Ethereum Classic, and Multi-Geth removed it on 2020-07-31, leaving Core-Geth and Besu as the clients that could follow future ETC forks.
status: draft
kind: development
chain: etc
date: 2020-07-16
time: 16:54
dateEnd: 2020-07-31
caption: Two clients that ran most ETC nodes leave the chain.
sources:
  - {url: https://github.com/openethereum/parity-ethereum/pull/11821, title: Remove Ethereum Classic, date: 2020-07-15}
  - {url: https://x.com/OpenEthereumOrg/status/1285555754775322626, title: OpenEthereum on X, date: 2020-07-21}
  - {url: https://github.com/multi-geth/multi-geth/releases/tag/v1.9.18, title: MultiGeth v1.9.18, date: 2020-07-31}
  - {url: https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project, title: "OpenEthereum Supported 50% of Ethereum Classic Nodes. Now It's Leaving the Project", date: 2020-07-20}
  - {url: https://github.com/openethereum/openethereum/releases/tag/v3.1.0, title: OpenEthereum v3.1.0, date: 2020-11-03}
seeAlso: [core-geth, core-geth-launch, attack-2020-08-a, wei-tang]
---

OpenEthereum developer vorot93 opened "Remove Ethereum Classic" on 2020-07-15, citing "continued negative publicity from ETC stakeholders" and ending "Perhaps it's time for a divorce." [[wei-tang]] approved it the same day, adding that ETC support in Multi-Geth was "also in the process of being deprecated". Georgi87 approved it so that Gnosis could "focus our development efforts on Ethereum mainnet", and it merged at 16:54 UTC on 2020-07-16. [[bob-summerwill]] replied that the codebase was "still used by nearly 50% of end-users on ETC" and that the Cooperative would recommend [[core-geth]] and Hyperledger Besu ([GitHub](https://github.com/openethereum/parity-ethereum/pull/11821)). OpenEthereum announced it on X on 2020-07-21 ([OpenEthereum](https://x.com/OpenEthereumOrg/status/1285555754775322626)).

CoinDesk counted 615 ETC nodes, with OpenEthereum on 294 and Multi-Geth on 131, so 425 would not follow future forks. Besu had three and Core-Geth 187 ([CoinDesk](https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project)). Multi-Geth v1.9.18 removed ETC on 2020-07-31, saying Ethereum Classic "broke its core principle" of immutability in Phoenix and pointing to "excessive community toxicity" ([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.9.18)). The [[attack-2020-08-a]] began the same day. OpenEthereum v3.1.0 dropped Classic from its code on 2020-11-03 ([GitHub](https://github.com/openethereum/openethereum/releases/tag/v3.1.0)).
