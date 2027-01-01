---
title: Sovereignty Vault
summary: ECIP-1111에 따라 ETC의 기본 수수료 수입을 받게 될 영구 주소인 Sovereignty Vault를 정의하며, 표준 OpenZeppelin 업그레이드 가능 프록시로 배포됩니다.
aliases: [ECIP-1112]
translation: machine
---

[[cody-burns]]와 [[chris-mercer]]는 2025-07-04에 ECIP-1112를 만들었습니다. 2025-07-04 발표에서는 이를 "Olympia Treasury Contract"로 소개했고, 현재 본문은 Sovereignty Vault라고 부릅니다.

주소는 [[ecip-1111]]을 활성화하는 포크에 의해 클라이언트 체인 설정에 고정되며, 그 뒤의 로직은 업그레이드할 수 있습니다. 이 ECIP는 업그레이드 권한이 생성 시점에 설정되고 옮길 수 없는, 수정하지 않은 OpenZeppelin `TransparentUpgradeableProxy`를 요구합니다. 합의 계층의 적립은 컨트랙트 코드를 실행하지 않아 내부 카운터가 갱신되지 않으므로, 모든 구현은 사용 가능한 금액을 계정 자체의 잔액에서 가져와야 합니다.

활성화 블록을 정하기 전에 컨트랙트가 배포되어 검사할 수 있어야 하며, 주소, 검증된 소스, 역할 표가 공개되어야 합니다. ECIP-1112는 자체 합의 규칙을 추가하지 않습니다. 잔액의 거버넌스는 [[ecip-1113]], [[ecip-1114]] 같은 다른 ECIP에 맡깁니다. 이 문서는 Draft입니다.
