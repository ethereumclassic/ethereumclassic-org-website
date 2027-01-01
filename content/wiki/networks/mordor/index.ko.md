---
title: Mordor 테스트넷
summary: Ethereum Classic의 주 테스트넷으로, 체인 ID 63의 작업 증명 Etchash 체인입니다. Morden, Kensington, Nazgul을 대체하기 위해 2019년 10월에 출범했습니다.
translation: machine
---

Mordor는 모든 ETC 클라이언트가 지원하는 공정 출범(fair launch) Ethash 작업 증명 테스트넷으로 2019-10-04에 발표되었으며, [[morden|Morden]], [[kensington|Kensington]], [[nazgul|Nazgul]] 테스트넷을 대체하기 위한 것이었습니다([출범 게시글](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). 제네시스 블록의 시각은 2019-10-03 22:31 UTC입니다([블록 0](https://etc-mordor.blockscout.com/block/0)). 현재는 메인넷과 같이 Etchash로 채굴하며, ETC 업그레이드는 [[mainnet]]에 적용되기 전에 Mordor에서 활성화됩니다.

코인은 Mordor Ether(METC)로, 자원봉사자가 운영하는 faucet에서 받거나 Core-Geth의 `geth --mordor --mine`으로 직접 채굴합니다([테스트넷 가이드](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)). ETC Cooperative가 공개 엔드포인트 `https://rpc.mordor.etccooperative.org`를 운영하며, [[0xrpc]], [[etc-network-info]], [[thirdweb]], [[blockscout-api-rpc|Blockscout]]은 키가 필요 없는 엔드포인트를 제공합니다. [[tatum]], [[swiftnodes]], [[getblock]], [[routemesh]]는 무료 키나 엄격한 요청 제한 조건으로 Mordor를 제공합니다. Blockscout은 [익스플로러](https://etc-mordor.blockscout.com)를 운영합니다. ethereum-lists에 등록된 faucet은 [HebeSwap](https://easy.hebeswap.com/#/faucet)과 [faucet.mordortest.net](https://faucet.mordortest.net)입니다. 구성 파일은 [github.com/mordortestnet](https://github.com/mordortestnet)에 있습니다.

운영이 종료된 [[kotti]] 권위 증명 테스트넷은 2023년 7월 Core-Geth가 제거할 때까지 Mordor와 나란히 운영되었습니다.
