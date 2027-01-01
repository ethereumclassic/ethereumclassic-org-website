---
title: Besu, Ethereum Classic 지원 중단
summary: 2026-03-05에 릴리스된 Besu 26.2.0이 Ethereum Classic과 Mordor 지원을 제거했습니다. 앞서 2025-12-12의 25.12.0은 작업 증명과 함께 이를 지원 중단 예정으로 지정했습니다.
caption: Besu 26.2.0이 Classic과 Mordor 지원을 제거함.
translation: machine
---

Besu의 메인테이너들은 2024-09-24에 작업 증명 합의가 "간소화 및 지원 중단 대상"이라고 발표하고, 이를 유지하려는 사람에게는 플러그인을 권하면서도 "그러한 플러그인을 만들겠다고 약속하지는 않는다"고 밝혔습니다([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). 2025-11-18에는 한 이슈에서 ETC 메인넷(네트워크 ID 61)과 Mordor(네트워크 ID 7)의 제거 계획을 제시하며, "Ethereum Classic 네트워크에서 Besu에 의존하는 사용자는 없다"고 전제했습니다([issue 9460](https://github.com/besu-eth/besu/issues/9460)). 2025-12-12의 릴리스 25.12.0은 Classic과 Mordor 지원을 지원 중단 예정으로 표시했습니다([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

제거 작업은 2026-02-09에 풀 리퀘스트 9671로 병합되었습니다([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Besu 26.2.0은 2026-03-05에 이를 반영해 출시되었고, 호환성이 깨지는 변경 사항에 "Besu의 ETC Classic 지원이 제거되었습니다. 여기에는 Mordor와 Spiral을 포함한 모든 ETC 관련 하드 포크가 포함됩니다"라고 적었습니다([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Besu는 2019년부터 ETC를 지원해 왔습니다([[besu-adds-etc]]).

Besu의 ETC 지원은 [[besu-etc-plugin]]에서 이어졌습니다. 이 플러그인의 첫 안정 릴리스인 26.6.1-etc는 Besu 26.6.1을 기반으로 2026-07-03에 나왔습니다([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
