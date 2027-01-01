---
title: OpenEthereum과 Multi-Geth, ETC 지원 중단
summary: 2020-07-16에 OpenEthereum이 Ethereum Classic을 제거하는 풀 리퀘스트를 병합했고, Multi-Geth도 2020-07-31에 제거하면서 이후의 ETC 포크를 따라갈 수 있는 클라이언트는 Core-Geth와 Besu만 남았습니다.
caption: ETC 노드 대부분을 돌리던 두 클라이언트가 체인을 떠남.
translation: machine
---

OpenEthereum 개발자 vorot93은 2020-07-15에 "Remove Ethereum Classic"을 열면서 "ETC 이해관계자들에게서 계속되는 부정적 평판"을 이유로 들고 "이제 이혼할 때인지도 모르겠다"로 글을 맺었습니다. [[wei-tang]]은 같은 날 이를 승인하며 Multi-Geth의 ETC 지원도 "중단 절차를 밟고 있다"고 덧붙였습니다. Georgi87은 Gnosis가 "Ethereum 메인넷에 개발 노력을 집중"할 수 있도록 승인했고, 이 풀 리퀘스트는 2020-07-16 16:54 UTC에 병합되었습니다. [[bob-summerwill]]은 이 코드베이스를 "ETC 최종 사용자의 거의 50%가 아직 쓰고 있다"며, Cooperative는 [[core-geth]]와 Hyperledger Besu를 권장하겠다고 답했습니다([GitHub](https://github.com/openethereum/parity-ethereum/pull/11821)). OpenEthereum은 2020-07-21에 X에서 이를 알렸습니다([OpenEthereum](https://x.com/OpenEthereumOrg/status/1285555754775322626)).

CoinDesk는 ETC 노드를 615개로 집계했는데, OpenEthereum이 294개, Multi-Geth가 131개여서 425개가 이후의 포크를 따라가지 못하게 되었습니다. Besu는 3개, Core-Geth는 187개였습니다([CoinDesk](https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project)). Multi-Geth v1.9.18은 2020-07-31에 ETC를 제거하면서, Ethereum Classic이 Phoenix에서 불변성이라는 "핵심 원칙을 깼다"고 말하고 "커뮤니티의 지나친 독성"을 지적했습니다([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.9.18)). 같은 날 [[attack-2020-08-a]]이 시작되었습니다. OpenEthereum v3.1.0은 2020-11-03에 코드에서 Classic을 뺐습니다([GitHub](https://github.com/openethereum/openethereum/releases/tag/v3.1.0)).
