---
title: Ethereum Classic 자금 지원 제안 절차
summary: Olympia Treasury의 자금을 요청하고 투표하고 지급하는 비허가형 절차인 Ethereum Classic Funding Proposals(ECFP)를 정의합니다.
aliases: [ECIP-1114, ECBP-1114]
translation: machine
---

[[cody-burns]]와 [[chris-mercer]]는 2025-07-04에 ECIP-1114를 만들었습니다. 누구나 ECFP를 제출할 수 있으며, 여기에는 식별자, 수령자, 금액, 메타데이터가 담깁니다. 제안은 제출에서 [[ecip-1113]]에 따른 Olympia DAO 투표를 거쳐 타임락이 적용된 실행으로 진행됩니다.

각 지급은 오프체인 메타데이터의 해시에 묶이며, 트레저리는 내용을 알 수 없는 대상, 값, calldata 페이로드만 봅니다. 스팸을 막기 위해 이 ECIP는 참여 기준, 제출 대기 시간, 초안 검토 기간을 정합니다. 또한 법정화폐 지급을 처리하되 트레저리에 대한 권한은 갖지 않는, Wyoming에 등록하는 선택적 Ethereum Classic DAO LLC도 설명합니다.

ECIP-1114는 합의 로직을 추가하지 않으며 Draft입니다.
