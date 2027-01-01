---
title: Mystique EVM 및 프로토콜 업그레이드
summary: 2022년 2월 블록 14,525,000에서 EIP-1559 수수료 소각 없이 Ethereum의 London 변경 사항을 ETC에 도입한 Mystique 하드 포크 사양.
aliases: [ECIP-1104]
translation: machine
---

Cody Burns는 2021-07-28에 ECIP-1104를 작성했습니다. London에서 SELFDESTRUCT 가스 환급을 없애고 SSTORE 환급을 줄이는 EIP-3529와, 코드가 0xEF 바이트로 시작하는 새 컨트랙트를 거부하는 EIP-3541을 가져옵니다.

소각되는 기본 수수료가 [[ecip-1017]]의 통화 정책과 충돌하므로 EIP-1559와 BASEFEE 옵코드(EIP-3198)는 제외합니다. ETC는 이미 난이도 폭탄을 제거했으므로 EIP-3554의 난이도 폭탄 지연도 제외합니다. 활성화 블록은 Mordor 5,520,000, Kotti 5,578,000, 메인넷 14,525,000이었으며, 메인넷에서는 [[mystique]]가 2022-02-12에 활성화되었습니다. 이 ECIP는 구현 클라이언트로 Core-Geth와 Hyperledger Besu를 명시합니다. 상태는 Final입니다.
