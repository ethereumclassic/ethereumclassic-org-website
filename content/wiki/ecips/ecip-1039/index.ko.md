---
title: 통화 정책 반올림 사양
summary: 두 번째 시대부터 클라이언트가 ECIP-1017의 블록 보상과 엉클 보상을 반올림하는 방식을 고정하여, 모든 클라이언트가 같은 금액을 지급하고 체인이 분리되지 않도록 합니다.
aliases: [ECIP-1039]
translation: machine
---

ETCDEV의 meowsbits는 클라이언트 팀들이 [[ecip-1017]] 통화 정책 본문을 여러 가지로 해석할 수 있다는 점을 발견한 뒤 2017년 11월에 ECIP-1039를 작성했습니다([go-ethereum issue 352](https://github.com/ethereumproject/go-ethereum/issues/352), [Parity issue 6523](https://github.com/paritytech/parity/issues/6523)).

이 규칙은 시대마다 반올림하는 대신 `eraBlockReward * 4^era / 5^era`로 시대의 블록 보상을 한 번만 내림합니다. 엉클 포함 보상은 이미 반올림된 블록 승자 보상의 1/32이며, 엉클마다 반올림합니다. 본문은 반복 반올림이 22번째 시대에 처음으로 차이를 낸다는 점을 보여 줍니다.

2017-12-11 [[gotham]] 업그레이드와 함께 블록 5,000,000에서 시작된 두 번째 시대부터 적용됩니다. 상태는 Final입니다.
