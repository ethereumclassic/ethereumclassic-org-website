---
title: Astor 테스트넷
summary: ECIP-1049에서 제안한 채굴 방식 변경인 Keccak-256 작업 증명을 위한 실험용 테스트넷으로, 2021년부터 2023년 Besu가 제거할 때까지 Hyperledger Besu에 체인 ID 212로 있었습니다.
translation: machine
---

Astor는 [[ecip-1049]]에서 제안하는 변경대로 Ethash 대신 Keccak-256(SHA3)으로 채굴하는 테스트넷이었습니다. [Mordor 출범 게시글](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)은 이를 2019년의 ETC 테스트넷 중 하나로 소개합니다.

> 2019년 제네시스, SHA3 작업 증명, 클라이언트 지원 없음, 실험용 테스트넷

Hyperledger Besu는 2021-03-14에 체인 ID 212, 제네시스 블록부터 ECIP-1049가 활성화된 Astor 구성을 추가했습니다([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)). Keccak 채굴을 위한 Core-Geth pull request에도 네트워크 ID와 체인 ID가 212인 Astor 구성이 담겨 있었지만, 병합되지 않고 닫혔습니다([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)). 2022-02-23 코어 개발자 콜의 기록은 당시 작업 상황을 이렇게 전합니다.

> Astor 지원은 이미 Besu에 통합되어 있습니다. core-Geth용 pull request가 있고 (Astor에서 블록 채굴도 성공했지만) 통합할 만큼 깔끔하게 만들려면 구조를 다시 설계해야 합니다.

Besu는 2023-01-02에 병합된 23.1.0에서 Ropsten, Kiln, Shandong과 함께 Astor를 제거했습니다. 변경 로그는 이들을 이제 사용자가 제네시스 파일을 제공해야 하는 지원 중단 네트워크라고 부릅니다([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)). ECIP-1049는 메인넷에 도달하지 못한 채 2022-05-20에 철회되었고, 현재 ethereum-lists 레지스트리는 체인 ID 212를 관련 없는 네트워크에 부여하고 있습니다([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
