---
title: 에포크 길이 조정
summary: Etchash. DAG 증가를 늦추기 위해 Ethash 에포크 길이를 60,000 블록으로 두 배 늘렸으며, 블록 11,700,000의 Thanos 포크에서 활성화되었습니다.
aliases: [ECIP-1099, Etchash]
translation: machine
---

Luke Williams(iquidus)는 2020-09-10에 [[ecip-1043]]의 대안으로 ECIP-1099를 작성했습니다. Ethash는 30,000 블록마다 DAG를 키우는데, 2020년 말에는 DAG가 4 GB에 가까워져 곧 4 GB GPU가 네트워크에서 밀려날 상황이었습니다. ECIP-1099는 기존 시드 일정을 유지한 채 에포크 길이를 60,000 블록으로 두 배 늘려, DAG 크기를 줄이고 증가 속도를 절반으로 낮춥니다. 수정된 알고리즘은 Etchash라고 부릅니다.

2020-11-28 블록 11,700,000(에포크 390)의 [[thanos]] 하드 포크에서, Mordor에서는 블록 2,520,000에서 활성화되었습니다. 권위 증명 테스트넷인 Kotti는 변경이 필요 없었습니다. Core-Geth와 Hyperledger Besu가 이를 구현했고, ETC Labs의 go-etchash 라이브러리와 open-etc-pool이 채굴용으로 이를 지원했습니다. 이 ECIP의 상태는 Final입니다.
