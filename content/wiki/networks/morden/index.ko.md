---
title: Morden Classic 테스트넷
summary: 2015년부터의 원조 Ethereum 작업 증명 테스트넷으로, Classic 쪽에서 Morden Classic으로 계속 운영되다가 2020년 Phoenix 업그레이드와 함께 커뮤니티 지원이 중단되었습니다.
translation: machine
---

Morden은 2015년 Ethereum과 함께 출범한 작업 증명 테스트넷으로 Ethash로 채굴했습니다. [Mordor 출범 게시글](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)은 그 역사를 짧게 기록합니다.

> 2015년 Ethereum과 함께 제네시스, Ethash 작업 증명, 2016년 시작 Nonce `2**20` 관련 문제, 2017년 Ethereum Foundation이 포기, 2017년 Morden Classic

Ethereum Foundation이 손을 뗀 뒤, Ethereum Classic 클라이언트들은 이를 Morden Classic으로 계속 운영했으며, 체인 ID 62, 네트워크 ID 2, Morden Ether(TETC)라는 코인을 사용했습니다([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Geth Classic은 `geth --testnet`으로, Parity Ethereum은 `parity --chain morden`으로 실행했습니다. Multi-Geth는 지원한 적이 없습니다([eth-classic/morden](https://github.com/eth-classic/morden)).

ETC 업그레이드는 메인넷보다 먼저 Morden에서 실행되었습니다. [[atlantis]]는 2019년 7월 블록 4,729,274에서([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)), [[agharta]]는 2019-11-13 블록 5,000,381에서 활성화되었습니다([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

2019-10-04의 [[mordor]] 출범은 이를 대체하려는 것이었습니다. 이후 [[ecip-1088]], 즉 [[phoenix]] 업그레이드가 지원을 종료했습니다.

> Geth Classic 클라이언트와 Morden 테스트넷은 더 이상 커뮤니티의 지원을 받지 않으며 _Phoenix_ 업그레이드도 적용되지 않습니다.

2021년 10월에는 이 체인을 보관하려는 사람을 위해 부트노드 두 개가 공개되었습니다. README는 마지막 구성을 여전히 인식하는 클라이언트로 OpenEthereum v3.2.6, Parity Ethereum v2.7.2, Classic Geth v6.1.12를 들고, 0이 아닌 시작 nonce 때문에 Geth, Multi-Geth, Core-Geth는 동기화할 수 없다고 설명합니다([eth-classic/morden](https://github.com/eth-classic/morden)).
