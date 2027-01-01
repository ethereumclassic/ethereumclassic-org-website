---
summary: Hyperledger Besu에 Ethereum Classic 프로토콜 규칙을 더해, Besu가 ETC를 동기화하고 검증할 수 있게 하는 플러그인.
translation: machine
---

Betc는 Besu ETC 플러그인입니다. Java로 작성된 Ethereum 클라이언트 [Besu](https://github.com/hyperledger/besu)에 Ethereum Classic과 Mordor의 규칙을 추가합니다. 업스트림 Besu에 없는 확장 지점이 필요하므로, 배포 아카이브에는 [besu-etc/besu](https://github.com/besu-etc/besu) 포크로 빌드한 Besu가 들어 있습니다.

버전 26.6.1-etc는 2026-07-03에 릴리스되었으며 Spiral까지의 규칙을 다룹니다. Besu가 작업 증명을 제거하기 전 마지막 계열인 Besu 26.6.1을 기반으로 빌드되었습니다. 자체 작업 증명 검사를 갖춘, 더 최신 Besu 기반의 플러그인 사전 릴리스도 같은 페이지에 있습니다. 둘 다 아직 Wasp([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132))를 지원하지 않습니다.
