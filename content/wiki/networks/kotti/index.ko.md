---
title: Kotti 테스트넷
summary: 운영이 종료된 Ethereum Classic의 Clique 권위 증명 테스트넷으로, 2018년에 출범했고 2023년 7월 Core-Geth에서 제거되었습니다.
translation: machine
---

Kotti는 Görli 테스트넷 이니셔티브의 일환으로 2018년 12월에 출범했습니다([eth-classic/kotti](https://github.com/eth-classic/kotti)). Clique 권위 증명(PoA)을 사용했으며, EVM을 지원하는 최초의 크로스 클라이언트 PoA 네트워크로 소개되었습니다([Mordor 출범 게시글](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). 코인은 Kotti Ether(KOT)였습니다.

ETC 하드 포크는 [[mordor]]와 함께 메인넷보다 먼저 Kotti에서 활성화되었습니다. Core-Geth v1.12.4는 2022년 1월 Kotti의 Mystique를 블록 5,578,000으로 설정했습니다([릴리스 노트](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4)).

Core-Geth v1.12.13은 2023-07-07에 Kotti 지원을 제거했습니다([릴리스](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13), [PR 552](https://github.com/etclabscore/core-geth/pull/552)). 릴리스 노트는 아직 Kotti를 동기화하는 사용자에게 v1.12.12를 쓰거나, v1.12.13에 Kotti 제네시스를 가져와 쓰라고 안내합니다. ethereum-lists 체인 레지스트리는 체인 6을 RPC 엔드포인트가 없는 지원 중단 체인으로 표시합니다.
