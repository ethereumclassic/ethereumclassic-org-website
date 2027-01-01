---
title: 상하이 DoS 공격이 ETC에 닿다
summary: 2016-09-22부터 EXTCODESIZE처럼 값이 지나치게 싼 옵코드를 쓰는 스팸 트랜잭션이 Ethereum에 이어 ETC를 느려지게 했고, ETC는 2016-10-25의 첫 하드 포크에서 이 옵코드의 가격을 다시 매겼습니다.
caption: 값싼 옵코드 스팸이 두 체인의 노드를 멈춰 세움.
translation: machine
---

2016-09-22에 Ethereum Foundation의 [[jeffrey-wilcke]]는 채굴자들에게 "네트워크가 공격받고 있다"고 알렸습니다. 공격 트랜잭션은 블록당 약 50,000번 EXTCODESIZE 옵코드를 호출했습니다. 가스 비용은 적었지만 노드가 디스크에서 상태를 읽어야 해서, 일부 블록은 처리하는 데 오랜 시간이 걸렸습니다([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). [[christian-seberino]]는 공격이 상하이 개발자 컨퍼런스 무렵에 시작되어 몇 주간 이어졌으며 EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL, SUICIDE처럼 값이 지나치게 싼 명령어를 이용했고, 결국 ETC도 같은 방식으로 공격받았다고 썼습니다([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

[[arvicco]]는 2016-10-17에 지난 한 주 동안 두 네트워크가 "거의 쓸 수 없는" 상태가 되었다고 썼습니다. 동기화가 느려지고 멈췄으며, 유효한 트랜잭션이 블록에 담기기까지 오래 기다렸고, Parity와 Geth 풀 노드가 다운되었습니다. 클라이언트 수정으로 할 수 있는 일은 "한계가 있어" ETC는 해당 연산의 가격을 다시 매기는 하드 포크가 필요했고, Ethereum은 자체 포크인 [[tangerine-whistle]]에 블록 2,463,000을 골랐습니다([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

ETC의 포크인 [[gas-reprice]]는 2016-10-25 04:06 UTC에 채굴된 블록 2,500,000에서 적용되었습니다([Blockscout](https://etc.blockscout.com/block/2500000)). 프로젝트 블로그는 네트워크 분리가 없었다고 전했습니다([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
