---
title: MESS(Modified Exponential Subjective Scoring) 비활성화
summary: Ethereum이 지분 증명으로 전환한 뒤, Spiral 포크 블록인 블록 19,250,000에서 Core-Geth의 MESS(ECBP-1100)를 기본값으로 껐습니다.
aliases: [ECIP-1110, ECBP-1110]
translation: machine
---

[[meowsbits]]는 2023-09-17에 ECIP-1110을 작성했습니다. MESS([[ecip-1100]])는 Ethereum의 훨씬 큰 Ethash 해시레이트가 ETC를 겨냥할 수 있던 시기인 2020년에 깊은 재구성에 대한 임시 방어책으로 추가되었습니다. 이 ECIP는 2022년 9월 Ethereum이 지분 증명으로 옮긴 뒤 ETC가 남은 호환 해시레이트의 약 85%를 차지하게 되었으므로, 주관적인 체인 선택 규칙을 유지하는 비용이 그것이 대비하는 위험보다 커졌다고 주장합니다.

MESS는 메인넷에서 [[spiral]]과 함께 블록 19,250,000에서, Mordor에서는 블록 10,400,000에서 기본값으로 비활성화되었습니다. [[core-geth]] v1.12.17은 이 변경과 함께 재정의 플래그 `--override.ecbp1100-deactivate`를 담고 있습니다. MESS를 구현한 클라이언트는 Core-Geth뿐이었으므로 다른 클라이언트는 변경이 필요 없었습니다. ECIP-1100은 이 ECIP에 의해 Replaced로 표시되었고, 이 ECIP의 상태는 Active입니다.
