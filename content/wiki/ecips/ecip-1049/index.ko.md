---
title: ETC 작업 증명 알고리즘을 Keccak256으로 변경
summary: ETC의 Etchash 작업 증명을 DAG 없는 Keccak-256으로 교체하자는 제안. 2019년부터 논의되었고, 합의 없이 2022-05-20에 철회되었습니다.
aliases: [ECIP-1049]
translation: machine
---

Alexander Tsankov는 2019년 1월의 51% 공격 이후 그달에 ECIP-1049를 열었습니다. Bob Summerwill이 공동 저자로 올라 있습니다. 이 제안은 Ethash(이후 Etchash)를 DAG 없는 Keccak-256으로 바꾸는 것이었습니다. 본문은 별도의 알고리즘을 쓰면 ETC 전용 채굴 기반이 형성되고, Ethereum에서 해시 파워를 빌려 오기가 더 어려워지며, 컨트랙트가 이미 가진 `keccak256`으로 블록 헤더를 검증할 수 있다고 주장합니다.

이 제안은 [2022-02-23 Core Devs Call](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results)을 포함해 여러 해 동안 논쟁을 불렀습니다. Bob Summerwill은 활발한 작업이 없고, 분명한 합의가 없으며, Ethereum이 지분 증명으로 옮기기 전의 기회를 놓쳤다는 이유로 [PR 486](https://github.com/ethereumclassic/ECIPs/pull/486)에서 이를 철회했고, 이 PR은 2022-05-20에 병합되었습니다. 2020년의 순정 SHA3-256 변형인 [[ecip-1095]]은 ECIP-1049를 대체한다고 명시합니다.
