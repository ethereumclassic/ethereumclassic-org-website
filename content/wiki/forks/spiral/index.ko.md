---
summary: 블록 19,250,000에서 PUSH0 등 Shanghai의 EVM 변경 사항을 도입한 2024년 ETC 업그레이드입니다. 같은 블록에서 MESS가 꺼졌습니다.
caption: "Shanghai의 변경 사항. MESS가 꺼짐."
translation: machine
---

Spiral은 Ethereum의 Shanghai 업그레이드 기능을 Ethereum Classic에 도입해 Ethereum과의 호환성을 유지했습니다.

공지: [Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/).

Spiral은 Mordor에서 블록 9,957,000부터 시험을 거친 뒤, 2024-02-05 01:37 UTC에 채굴된 블록 19,250,000에서 활성화되었습니다. [[ecip-1109]]는 EIP-3651(warm COINBASE), EIP-3855(PUSH0), EIP-3860(initcode 제한과 계량), EIP-6049(SELFDESTRUCT 지원 중단 예고)를 포함합니다. EIP-4399는 제외하므로 ETC에서 옵코드 0x44는 여전히 블록 난이도를 반환하며, ETC에는 검증자가 없어 EIP-4895도 제외합니다. [[ecip-1110]]은 같은 블록에서 MESS를 끄도록 정했습니다. [[mess-off]]를 참조하세요.
