---
title: Geth와 Parity, ETC용 빌드 출시
summary: 2016-07-27에 go-ethereum의 ethereumproject 포크가 DAO 코드를 제거한 Ethereum Classic 1.4.10을 릴리스했고, 2016-07-31에는 Parity 1.2.3이 두 체인의 네트워크 안정성을 수정했습니다.
caption: ETC용 Geth 1.4.10이 출시되고 Parity 1.2.3이 뒤따름.
translation: machine
---

2016-07-27 19:41 UTC에 go-ethereum의 ethereumproject 포크가 "Ethereum Classic 네트워크 전용 Geth 1.4.10 빌드"인 Ethereum Classic 1.4.10(태그 `6aaf5f3`)을 공개했습니다. 이 빌드는 "모든 DAO 코드가 제거"되었고 추가 플래그가 필요 없었습니다. 처음으로 갈라지는 해시를 BadHash 맵에 추가해 포크 체인을 피했고, 자원자 네 명이 부트노드를 운영했습니다. 이어서 Classic Mist 지갑이 나올 예정이었습니다([GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3)).

Ethcore([[parity-technologies]])는 2016-07-16의 Parity 1.2.2에서 [[dao-fork]]를 기본으로 켠 채 출시한 상태였습니다([Parity 변경 로그](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)). CoinDesk는 2016-07-24에 Gavin Wood가 Ethcore가 Ethereum Classic을 지원하는 Parity 버전을 작업 중이라고 Twitter에서 말했다고 보도했습니다([CoinDesk](http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/)). 2016-07-31에는 패치 릴리스인 Parity 1.2.3이 뒤따랐는데, "Ethereum HF 체인과 Ethereum classic 체인 모두의 네트워크 안정성 문제를 해결"하고 트레이싱 API를 변경했습니다([Parity 변경 로그](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md), [GitHub](https://github.com/openethereum/openethereum/releases/tag/v1.2.3)).
