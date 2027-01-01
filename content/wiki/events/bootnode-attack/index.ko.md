---
title: 부트노드 공격으로 Core-Geth 긴급 패치
summary: 2026-03-18에 Core-Geth v1.12.21(Aegis)이 출시되었습니다. 잘못된 형식의 ECIES 핸드셰이크로 ETC 부트노드가 충돌을 반복하게 만드는 공격에 대응한 긴급 패치였습니다.
aliases: [Aegis, Core-Geth v1.12.21]
caption: Core-Geth v1.12.21이 부트노드 충돌 반복 공격을 패치함.
translation: machine
---

Aegis라는 이름의 [[core-geth]] v1.12.21은 2026-03-18 23:26 UTC에 "Ethereum Classic 부트노드를 겨냥해 진행 중인 공격에 대응하는 긴급 패치"로 공개되었습니다. 악의적인 P2P 트래픽이 ECIES 핸드셰이크 경로에 입력 검증이 빠진 점을 악용해 "노드가 재시작할 때 충돌을 반복하게" 만들었습니다. 이 릴리스는 업스트림 go-ethereum의 수정 사항 세 가지, 즉 바로잡은 최소 암호문 길이, 원격 공개 키가 예상 곡선 위에 있는지 확인하는 검사, RLPx 핸드셰이크 메시지의 2 KB 상한을 체리픽했습니다. 합의 변경은 없었습니다([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)).

직전 릴리스인 v1.12.20은 2024-06-10에 나온 것이었습니다([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)). go-ethereum은 이 충돌(CVE-2026-22862)에 대한 권고를 2026-01-13에, 잘못된 곡선 결함(CVE-2026-26315)에 대한 권고를 2026-02-18에 게시한 상태였습니다([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h), [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)).

ethereumclassic.com의 보안 감사 페이지에 따르면 이 릴리스 계열은 "21개월 동안 보안 유지보수 없이 지나왔으며", etclabscore 메인테이너들은 공격이 보고된 지 약 5시간 만에 ETC 코어 개발자들이 비공개로 알려 준 수정 사항으로 v1.12.21을 만들었고, 알려진 CVE 네 건은 해결되지 않은 채 남았습니다. 이후 2026-03-28에 v1.12.22가, 2026-09-14에 ethereumclassic/core-geth에서 v1.13.0이 나왔습니다([Core-Geth 보안 감사](https://ethereumclassic.com/build/clients/core-geth-security-audit)).
