---
title: Geth 버그로 ETC 체인 분리
summary: 2021-09-03, 일주일 전 Ethereum을 분리시킨 go-ethereum 합의 버그가 Ethereum Classic도 분리시켜, 패치하지 않은 Core-Geth v1.12.0 노드와 해시레이트의 약 20%가 잘못된 체인에 남았습니다.
aliases: [CVE-2021-39137]
caption: Geth 익스플로잇으로 패치 안 된 Core-Geth 노드가 소수 체인에 남음.
translation: machine
---

Geth EVM의 메모리 손상 버그인 CVE-2021-39137 때문에, 취약한 노드는 특수하게 조작된 트랜잭션에 대해 다른 상태 루트를 계산했습니다. 이 버그는 2021-08-27([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/))에 Ethereum의 블록 13107518에서 악용되어 소수 체인을 갈라놓았습니다([GitHub 권고문](https://github.com/advisories/GHSA-9856-9gg9-qcmq)). [[core-geth]]는 그날 v1.12.1에 수정을 담아 내놓았는데, 이 릴리스는 "지원하는 모든 네트워크의 치명적인 보안 취약점을 수정"합니다([Core-Geth](https://github.com/etclabscore/core-geth/releases/tag/v1.12.1)). 해당 풀 리퀘스트는 이 변경이 "메인넷 분리를 일으킨 EVM 문제를 수정한다"고 설명했습니다([Core-Geth](https://github.com/etclabscore/core-geth/pull/407)).

2021-09-03에 이 익스플로잇이 Ethereum Classic에 닿았습니다. [[stevan-lohja]]는 "ETC 메인넷 해시레이트의 약 20%가 떨어져 나갔다"고 썼고, 패치하지 않은 Core-Geth v1.12.0을 쓰는 채굴자와 채굴 풀일 것으로 보았습니다. Core-Geth 운영자는 v1.12.1 이상으로 옮겨야 했습니다. Hyperledger Besu 운영자는 그럴 필요가 없었는데, "이 취약점은 Go-Ethereum 배포판에만 해당"하기 때문이었습니다. [[blockscout]], Ethercluster, [[expedition-explorer]]은 올바른 체인에 남았고, 글의 업데이트는 네트워크가 "Geth 익스플로잇이 실행된 지 48시간 만에 회복했다"고 전했습니다([Stevan Lohja](https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305)). 하루 발행량은 두 달 사이 최저인 20.3k ETC로 줄었습니다([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)).
