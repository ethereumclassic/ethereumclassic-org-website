---
title: Spiral EVM 및 프로토콜 업그레이드
summary: 2024-02-05 블록 19,250,000에서 PUSH0 등 Shanghai의 EVM 변경 사항을 ETC에 도입한 Spiral 하드 포크의 Meta ECIP.
aliases: [ECIP-1109]
translation: machine
---

Christos Ziogas, [[diego-ll]], [[meowsbits]] 등 [[etc-cooperative]] 소속 세 사람은 2023-05-10에 ECIP-1109를 만들었습니다. Ethereum의 [[shanghai]] 업그레이드에서 EIP 네 가지를 채택합니다. EIP-3651(warm COINBASE), EIP-3855(PUSH0 옵코드), EIP-3860(initcode의 크기 제한과 가스 계량), EIP-6049(SELFDESTRUCT 사용 중단 예고)입니다.

지분 증명에 의존하는 EIP-4399(PREVRANDAO)와 EIP-4895(비콘 체인 출금)는 제외합니다. ETC에서 0x44 옵코드는 계속 블록 난이도를 반환합니다.

Mordor는 2023년 11월 블록 9,957,000에서 변경 사항을 활성화했습니다. 메인넷은 2024-02-05 01:37 UTC 블록 19,250,000에서 뒤따랐으며, 지원을 담은 릴리스는 [[core-geth]] v1.12.17이었습니다. 같은 블록에서 [[ecip-1110]]에 따라 MESS가 꺼졌습니다. 이 ECIP의 상태는 Final입니다.
