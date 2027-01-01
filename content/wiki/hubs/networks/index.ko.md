---
title: "네트워크"
summary: "Ethereum Classic 메인넷, Mordor 테스트넷과 그 이전의 테스트넷들을 체인 ID와 함께 소개하고, 개발용 사설 네트워크를 직접 운영하는 방법을 안내합니다."
sections:
  - title: "운영 중인 네트워크"
  - title: "운영 종료된 테스트넷"
translation: machine
---

Ethereum Classic에는 메인넷(체인 ID 61) 하나와 공개 테스트넷 하나가 있습니다. 그 공개 테스트넷은 체인 ID 63인 [[mordor]]입니다. Mordor는 메인넷처럼 Etchash로 채굴하며 모든 업그레이드를 메인넷보다 먼저 적용하므로, 컨트랙트를 실제 배포하기 전에 공개적으로 시험해 보기에 알맞은 곳입니다. 이곳의 코인은 가치가 없으며, 파우셋에서 받거나 Core-Geth에서 `geth --mordor --mine` 명령으로 직접 채굴해 얻습니다.

일상적인 작업에는 공개 테스트넷이 너무 느립니다. 자신의 컴퓨터에서 돌리는 사설 체인은 트랜잭션을 보내는 즉시 블록을 채굴하며, 버리고 몇 초 만에 다시 시작할 수 있습니다. [[local-devnet]]에서는 Core-Geth나 로컬 시뮬레이터를 메인넷과 같은 EVM 규칙으로 설정해 사설 체인을 운영하는 방법을 설명합니다.

ETC는 몇 가지 예외적인 경우를 빼면 EVM을 Ethereum과 맞추고 있으므로, Ethereum 테스트넷에서 작동하는 컨트랙트는 ETC에서도 똑같이 동작합니다. 차이는 Ethereum의 업그레이드가 아직 ETC에 도입되지 않은 부분에서 나타납니다. 이를 잡아내려면 메인넷에 출시하기 전에 Mordor에서 시험하세요.

Mordor 이전에는 여러 ETC 테스트넷이 동시에 있었습니다. Mordor는 Morden, Kensington, Nazgul을 대체하기 위해 2019-10-04에 출범했고([출범 발표 글](/blog/2019-10-04-mordor-testnet-launch/)), 권위 증명 네트워크인 Kotti는 2023년까지 Mordor와 함께 운영되었습니다.

파우셋이 작동하지 않으면 Ethereum Classic [Discord](/channels/)의 dev-general 채팅방에서 테스트넷 자금을 요청하세요. [[chainlist|Chainlist]]를 이용하면 RPC 엔드포인트와 탐색기를 포함해 Mordor를 web3 지갑에 추가할 수 있습니다([Chainlist의 Mordor](https://chainlist.org/chain/63)).
