---
title: Geth Classic 출시
summary: 2026-07-04에 Geth Classic v1.17.3-etc.1이 업스트림 go-ethereum을 최소한으로 고친 작업 증명 포크로 만든 새 ETC 클라이언트의 첫 안정 릴리스로 나왔습니다.
aliases: [Geth Classic v1.17.3-etc.1]
caption: 업스트림 go-ethereum에서 포크한 새 ETC 클라이언트.
translation: machine
---

[[geth-classic]] v1.17.3-etc.1은 2026-07-04 22:35 UTC에 공개되었으며, 이 프로젝트에서 사전 릴리스 표시가 없는 첫 릴리스입니다. 2026-03-31에 v1.16.8-etc.1 사전 릴리스가 나왔고, 2026-08-02에 v1.17.4-etc.1이 뒤를 이었습니다([릴리스](https://github.com/go-ethereum-classic/go-ethereum-classic/releases)).

[[diego-ll]]은 2026-06-26 [[community-call-55]]에서 이 클라이언트를 소개했습니다. 그는 선택한 릴리스 위에 커밋 "약 9개"를 얹은 업스트림 go-ethereum의 새 포크라고 설명했으며, [[core-geth]]를 기준으로 삼아 작업 증명과 통화 정책, 하드 포크 활성화 블록 같은 ETC 고유 사항을 다시 넣었다고 했습니다. go-ethereum이 머지 이후 삭제한 작업 증명 코드는 현대 아키텍처에서 컴파일되도록 되살려야 했습니다. 그는 시간이 지나면 core-geth를 Geth Classic으로 대체해 종료할 수 있지만, 자신은 core-geth 유지 관리를 계속할 것이며 누구에게도 이전을 강요하지 않겠다고 말했습니다. core-geth에서 Geth Classic으로 가는 단방향 데이터베이스 마이그레이션이 테스트 중이었습니다([커뮤니티 콜 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md)).
