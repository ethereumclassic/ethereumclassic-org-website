---
summary: 2016-10-25 블록 2,500,000에서 진행된 ETC 최초의 자체 하드 포크입니다. IO 부하가 큰 옵코드를 노린 2016년 스팸 공격을 막기 위해 EIP-150 가스 가격 재책정을 채택했습니다.
caption: "2016년 스팸 공격 이후 IO 옵코드의 가스 비용이 오름."
translation: machine
---

2016년 10월 Ethereum과 Ethereum Classic은 모두 노드의 실제 비용보다 훨씬 낮게 책정된 옵코드를 이용한 트랜잭션 스팸 공격을 받았습니다. 동기화가 느려지고 정상 트랜잭션이 블록에 담기기까지 오래 기다려야 했습니다. Ethereum은 블록 2,463,000의 Tangerine Whistle에서 이를 해결했습니다. Ethereum Classic은 같은 EIP-150 가스 변경을 Cody W Burns가 작성한 [[ecip-1015]]로 채택해, 2016-10-25 자체 블록 2,500,000에서 활성화했습니다.

EIP-150은 `EXTCODESIZE`, `EXTCODECOPY`, `BALANCE`, `SLOAD`, `CALL`, `SELFDESTRUCT`의 가스 비용을 올리고, 호출이 넘겨줄 수 있는 가스를 남은 가스의 63/64로 제한했습니다. 이 ECIP는 Classic Geth와 Parity 릴리스를 채굴 풀, 거래소, 지갑에 전달하는 조율 작업도 다루었습니다.

포크는 네트워크 분리 없이 통과되었습니다. [[dao-fork]] 이후 Ethereum Classic의 첫 프로토콜 업그레이드였습니다.

공지: [Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)](/blog/2016-10-17-gas-reprice-hard-fork/).
