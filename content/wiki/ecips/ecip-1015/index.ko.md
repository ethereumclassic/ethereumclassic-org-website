---
title: 트랜잭션 스팸 공격을 완화하기 위한 IO 집약 연산의 장기 가스 비용 변경
summary: 2016년 스팸 공격 이후 IO 집약 옵코드에 대한 EIP-150 가스 가격 재조정을 ETC에 도입했습니다. 2016-10-25 블록 2,500,000의 Gas Reprice 포크에서 활성화되었습니다.
aliases: [ECIP-1015]
translation: machine
---

2016년 10월 Ethereum과 Ethereum Classic 모두 가격이 지나치게 낮게 책정된 옵코드를 이용해 노드 동기화와 블록 처리를 느리게 만드는 트랜잭션 스팸 공격을 받았습니다. Ethereum은 [[tangerine-whistle]]에서 블록 2,463,000에 EIP-150으로 대응했습니다. [[cody-burns]]가 2016-10-25에 작성한 ECIP-1015는 같은 가스 변경을 ETC의 자체 절차에 따라 별도의 블록에서 채택했습니다.

이 포크는 2016-10-25 블록 2,500,000에서 활성화되었습니다. [발표문](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)은 노드 운영자에게 Classic geth 또는 Parity를 실행하라고 요청했는데, Ethereum Foundation의 geth 1.4.18이 ETH 포크 블록에서 `--oppose-dao-fork` 플래그를 올바르게 처리하지 못했기 때문입니다. The DAO 분리 이후 ETC의 첫 하드 포크였습니다. [[gas-reprice]]를 참조하세요.
