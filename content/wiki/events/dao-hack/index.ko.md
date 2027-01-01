---
title: "The DAO 자금 유출"
summary: "재진입 버그를 이용해 공격자가 The DAO의 약 360만 ETH를 자식 DAO로 옮깁니다."
aliases: [The DAO 해킹]
location: 온라인
caption: "재진입 버그로 약 360만 ETH (그리고 ETC)가 The DAO에서 빠져나감."
translation: machine
---

2016-06-17에 블록 1718497부터 한 공격자가 The DAO의 split 함수를 그 함수 안에서 재귀적으로 호출해, 트랜잭션마다 이더를 여러 번 거듭 빼 갔습니다. The DAO에 있던 이더의 약 3분의 1인 약 360만 ETH가 `0x304a554a310c7e546dfe434669c62820b7d83490`의 자식 DAO로 옮겨졌습니다([Wikipedia](https://en.wikipedia.org/wiki/The_DAO)).

자식 DAO의 규칙에 따라 이 자금은 약 27일 동안 잠겼습니다. Ethereum Foundation은 당일 게시글에서 출금을 막는 소프트 포크를 "롤백 없이" 제안했습니다([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). 서비스 거부 결함 때문에 소프트 포크는 무산되었고, Foundation은 대신 하드 포크, 즉 2016-07-20 블록 1,920,000의 [[dao-fork]]를 내놓았습니다. 이를 채택하지 않은 체인은 Ethereum Classic으로 이어졌습니다.
