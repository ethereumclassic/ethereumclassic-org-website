---
title: MESS 해제
summary: ECIP-1110은 ETC가 이제 이를 채굴할 수 있는 해시레이트의 약 85%를 보유하고 있다는 판단에 따라 Spiral 블록에서 재구성 페널티를 끕니다.
aliases: [MESS 끄기]
translation: machine
---

[[ecip-1110]]은 Core-Geth의 MESS([[ecip-1100]])를 블록 19,250,000에서 껐습니다. 이 블록은 2024-02-05 01:37 UTC에 채굴된 [[spiral]] 활성화 블록입니다([Blockscout](https://etc.blockscout.com/block/19250000)). 이 변경은 Core-Geth v1.12.17에 담겼습니다. Mordor 테스트넷에서는 블록 10,400,000에서 적용되었습니다.

이 ECIP는 MESS가 훨씬 거대한 Ethereum의 작업 증명 해시레이트에 대비한 임시방편이었으며, 그 위협은 2022년 Ethereum이 지분 증명으로 옮기면서 사라졌다고 주장합니다. 또한 ETC가 이제 "겉보기 해시레이트 공급의 약 85%"를 보유하고 있다고 추정하고, 분기 공격에 노출되는 점과 업스트림 코드를 병합하는 데 드는 추가 작업 등 MESS를 유지하는 비용이 "이제는 MESS가 완화하려던 위험보다 크다"고 말합니다([ECIP-1110](https://ecips.ethereumclassic.org/ECIPs/ecip-1110)).
