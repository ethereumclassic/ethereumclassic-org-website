---
title: Hyperledger Besu, ETC 지원 추가
summary: 2019-11-08에서 2019-11-15 사이에 Hyperledger Besu가 ChainSafe의 Ethereum Classic용 풀 리퀘스트 4건을 병합했고, 2019-11-20 Besu 1.3.5로 릴리스했습니다.
caption: Java 클라이언트가 ChainSafe의 ETC 지원을 병합함.
translation: machine
---

2019-09-10에 [[bob-summerwill]]은 [[etc-cooperative]]가 "Hyperledger Besu 코드베이스에 Ethereum Classic 지원을 구현하도록 ChainSafe에 자금을 지원하고 있다"고 발표했습니다([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). 코드는 Edward Mack이 [[chainsafe]]의 브랜치에서 작성했습니다. 2019-11-08에 병합된 PR 176은 "classic 네트워크와 kotti 테스트 네트워크의 설정 읽기"와 The DAO 포크 블록에 대한 피어 검증기를 추가했습니다([PR 176](https://github.com/besu-eth/besu/pull/176)). 이어서 ETC 포크들이 반영되었습니다. [[die-hard|DieHard]](ECIP-1010과 ECIP-1015)는 2019-11-12에([PR 177](https://github.com/besu-eth/besu/pull/177)), ECIP-1017 통화 정책을 담은 [[gotham]]은 2019-11-13에([PR 178](https://github.com/besu-eth/besu/pull/178)), [[atlantis]]는 2019-11-15에([PR 179](https://github.com/besu-eth/besu/pull/179)) 병합되었습니다.

2019-11-20에 공개된 Besu 1.3.5는 네 건 모두를 "edwardmack에게 감사드립니다"라는 말과 함께 실었습니다([릴리스](https://github.com/besu-eth/besu/releases/tag/1.3.5)). 이후 [[donald-mcintyre]]는 "ETC Cooperative가 ETC 지원을 Hyperledger Besu 본체 소프트웨어에 통합하는 비용을 댔으므로, Core Geth와 달리 본체의 다운스트림 버전이 아니다"라고 썼습니다([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
