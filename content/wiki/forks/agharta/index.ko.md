---
summary: 2020-01-12 블록 9,573,000에서 진행된 ETC 업그레이드로, EIP-1283의 SSTORE 변경 없이 Constantinople의 CREATE2, EXTCODEHASH, 비트 시프트 옵코드를 추가했습니다.
caption: "Constantinople의 변경 사항, CREATE2 포함."
translation: machine
---

Agharta는 Ethereum의 Constantinople 업그레이드에 담긴 EVM 옵코드를 Ethereum Classic에 도입했습니다. meowsbits와 Wei Tang이 작성한 [[ecip-1056]]에 명시된 대로 2020-01-12 블록 9,573,000에서 활성화되었습니다.

이 업그레이드로 세 가지 EIP가 적용되었습니다. EIP-145는 비트 시프트 명령어를, EIP-1014는 `CREATE2` 옵코드를, EIP-1052는 `EXTCODEHASH`를 추가합니다. Ethereum의 Petersburg 변경도 함께 반영해, 재진입 문제가 발견된 EIP-1283의 `SSTORE` 순 가스 계량을 제외했습니다.

테스트넷이 먼저 전환했습니다. [[morden|Morden Classic]]은 2019-11-13 블록 5,000,381에서, Mordor는 2019-11-20 블록 301,243에서, Kotti는 2019-12-11 블록 1,705,549에서 전환했습니다.

공지: [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
