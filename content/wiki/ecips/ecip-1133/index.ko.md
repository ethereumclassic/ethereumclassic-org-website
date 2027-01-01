---
title: 포크 2(Stinger) 프레임 트랜잭션 및 프로토콜 업그레이드
summary: ETC 계정이 양자 내성 서명으로 옮겨 갈 수 있도록 프레임 트랜잭션과 이에 필요한 EIP를 추가하는 Stinger 하드 포크의 Meta ECIP 초안.
aliases: [ECIP-1133]
translation: machine
---

[[cody-burns]], [[diego-ll]], [[istora-mandiri]]는 2026-12-05에 ECIP-1133을 만들었습니다. 이는 [[stinger]] 하드 포크를 정의하며, 이 포크는 EIP-8141, 즉 프레임 트랜잭션을 Ethereum이 [[hegota]]에서 활성화하는 형태로 ETC에 도입합니다.

프레임 트랜잭션은 계정 자체의 코드나 프로토콜 안의 검증기가 승인합니다. EIP-8141은 secp256k1과 양자 내성 방식인 leanSPHINCS 두 검증기를 정의합니다. EIP-7851은 계정이 ECDSA 키를 끌 수 있게 하며, 이 변경은 되돌릴 수 없습니다.

나머지 열 개의 EIP는 EIP-2780, EIP-7623, EIP-7708, EIP-7778, EIP-7825, EIP-7928, EIP-7976, EIP-8037, EIP-8038, EIP-8246입니다. 이 중 여덟 개는 [[glamsterdam]]의 일부인 Ethereum의 Amsterdam 업그레이드에서 가져옵니다.

이 포크는 [[ecip-1132|ECIP-1132]]와 [[ecip-1131|ECIP-1131]]을 필요로 합니다. 따르는 Ethereum 초안들이 아직 바뀌고 있어, 작성자들은 Draft를 벗어나기 전에 내용이 바뀔 것으로 예상합니다. Mordor와 메인넷의 활성화 블록은 TBD(미정)입니다.
