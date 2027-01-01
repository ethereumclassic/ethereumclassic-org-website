---
title: MESS (Modified Exponential Subjective Scoring)
summary: 2020년 8월 공격 이후 노드가 깊은 재구성에 저항하게 만든 2020년의 Core-Geth 규칙 MESS. ECIP-1110이 2024년 Spiral 블록에서 이를 껐습니다.
aliases: [ECIP-1100, ECBP-1100, MESS]
translation: machine
---

meowsbits는 2020년 8월의 51% 공격 이후 2020-09-09에 MESS를 제안했습니다. 이는 ECIP에 인용된 하나의 원칙에 기초합니다.

> 작은 재구성은 정상적이고 건강하며, 큰 재구성은 의심스럽다.

MESS를 실행하는 노드는 제안된 체인 구간을 총 난이도와 공통 조상 이후 경과 시간을 기준으로 자신의 구간과 비교합니다. 경쟁 구간이 오래 숨겨져 있었을수록, 노드가 그쪽으로 전환하려면 더 많은 추가 난이도가 필요합니다. 약 10분 미만의 재구성은 영향을 받지 않습니다. Vitalik Buterin의 Exponential Subjective Scoring을 수정한 형태이며 합의 규칙을 바꾸지 않으므로, ECBP로 제출되었고 하드 포크가 필요 없었습니다.

MESS는 messnet이라는 시험 네트워크에서, 이어서 Mordor에서 시연되었습니다. [[core-geth]]는 2020-10-11에 도달한 블록 11,380,000부터 메인넷에서 이를 켰습니다([[mess-on]]). Core-Geth는 이를 구현한 유일한 클라이언트였습니다. [[ecip-1110]]는 2024년 2월 [[spiral]] 포크인 블록 19,250,000에서 MESS를 비활성화했고, ECIP-1100의 상태는 Replaced로 바뀌었습니다.
