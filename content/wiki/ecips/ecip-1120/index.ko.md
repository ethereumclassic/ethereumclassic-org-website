---
title: 채굴자 보상을 갖춘 Basefee 시장
summary: 소각, 트레저리, 스마트 컨트랙트 없이 기본 수수료를 이후 블록들에 걸쳐 채굴자에게 지급하는 ETC용 EIP-1559 수수료 시장.
aliases: [ECIP-1120]
translation: machine
---

[[istora-mandiri]]와 [[diego-ll]]은 2025-12-04에 ECIP-1120을 만들었으며, 2026-01-12에 [pull request 547](https://github.com/ethereumclassic/ECIPs/pull/547)을 통해 Draft로 ECIPs 저장소에 병합되었습니다. [[london]]의 EIP-1559 기본 수수료 시장을 선택적 Type 2 트랜잭션, BASEFEE 옵코드와 함께 채택하며, 기존(legacy) 트랜잭션도 계속 작동합니다.

기본 수수료를 소각하는 대신, 각 블록은 이전 블록들의 일정 구간에서 모인 기본 수수료의 몫을 채굴자에게 지급합니다. 이는 Tim Roughgarden이 EIP-1559 분석에서 설명한 평활화의 한 형태입니다. 채굴자는 [[ecip-1017]]의 블록 보조금과 우선 수수료도 계속 받습니다.

잠정 매개변수는 가스 목표치 8,000,000, 시작 기본 수수료 1 gwei, 탄력성 배수 4(가스 상한 32,000,000), 균등 분배를 적용한 64 블록 룩백입니다. 이 ECIP는 이 값들이 확정되기 전에 클라이언트 구현과 시험이 필요하다고 밝히며, 연구는 [ecip1120.dev](https://ecip1120.dev)에서 추적합니다. [[ecip-1111]]의 트레저리 모델에 대한 대안으로 제시되었습니다.
