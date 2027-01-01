---
title: IOHK, Mantis 재출시
summary: 2020-12-09에 IOHK는 Mantis v3.2.1과 새 Mantis 지갑을 공개했고, 이는 ETC용 체크포인트와 프로토 트레저리를 시험 구현한 세 번의 부활 릴리스 가운데 마지막이었습니다.
aliases: [Mantis 부활]
caption: IOHK의 Scala 클라이언트가 체크포인트와 재무 기금을 갖추고 돌아옴.
translation: machine
---

[[iohk-mantis]]는 2020-12-09 10:56 UTC에 v3.2.1을 공개했는데, "ETC 네트워크에 트레저리 + 체크포인트의 시험 버전을 구현할 Mantis 부활 릴리스 3단계 시리즈 중 세 번째"였습니다([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v.3.2.1)). 1단계인 v3.0.0은 2020-10-22에 나왔습니다([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v3.0.0)).

Niamh Ahern이 쓴 IOHK의 글은 클라이언트, 메인넷과 Sagano, Mordor용 GUI [[mantis-wallet-wallet]], 파우셋(faucet), 탐색기를 나열하고, "Charles Hoskinson의 기조연설"이 있는 Crowdcast 출시 행사를 안내했습니다. 글은 "신뢰받는 권한자가 체크포인트를 발행할 블록을 선택할 수 있는" 체크포인트([[ecip-1097]])와 프로토 트레저리([[ecip-1098]])를 설명했습니다([IOHK](https://iohk.io/en/blog/posts/2020/12/09/the-new-mantis-bringing-security-and-stability-to-the-ethereum-classic-ecosystem-1/)).

> 이 제안은 기존 채굴 보상의 80%를 채굴자에게, 20%를 프로토 트레저리 스마트 컨트랙트에 분배하는 것을 구상합니다.

ECIP-1098은 나중에 철회되었습니다([[ecip-1098-withdrawn]]). 2025년에 [[chippr-robotics]]가 이 코드를 [[fukuii]]로 포크했는데, 그 README에는 IOHK가 "Mantis를 Ethereum Classic 네트워크용 Scala 클라이언트로 만들었다가 방치했다"고 적혀 있습니다([GitHub](https://github.com/chippr-robotics/fukuii)).
