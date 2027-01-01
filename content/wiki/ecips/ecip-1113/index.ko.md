---
title: Olympia DAO 거버넌스 프레임워크
summary: Olympia Treasury에서 지출하는 유일한 경로가 될 Governor, 투표 모듈, 타임락으로 구성된 Olympia DAO 거버넌스 프레임워크 초안.
aliases: [ECIP-1113, ECBP-1113]
translation: machine
---

[[cody-burns]]와 [[chris-mercer]]는 2025-07-04에 ECIP-1113을 만들었습니다. OpenZeppelin의 Governor와 Timelock 컨트랙트를 본뜬 모듈식 Governor, 투표 모듈, 타임락, 실행기를 명시합니다. 이들은 함께 [[ecip-1112]]의 트레저리 출금 인터페이스를 사용할 수 있는 유일한 호출자를 이룹니다.

Olympia DAO는 거버넌스 토큰 없이 출범합니다. 투표 모델, 매개변수, 모듈의 변경은 이 ECIP가 정의하는 절차인 Olympia Improvement Proposals(OIPs)를 거칩니다. 또한 선택적인 긴급 정지 및 실행 가드 모듈과, 위임된 지출 영역을 위한 하위 DAO 파이프라인도 설명합니다.

자금 요청은 [[ecip-1114]]를 따릅니다. 이 ECIP는 애플리케이션 계층에 속하며, 자체 합의 변경이 필요 없고, Draft입니다.
