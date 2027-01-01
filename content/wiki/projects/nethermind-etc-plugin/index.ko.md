---
summary: Nethermind 클라이언트에 ETC 메인넷(체인 61)과 Mordor 지원을 더하는 플러그인으로, --config classic으로 실행합니다.
translation: machine
---

Netc는 Nethermind ETC 플러그인입니다. C#으로 작성된 Ethereum 클라이언트 [Nethermind](https://github.com/NethermindEth/nethermind)가 Ethereum Classic과 Mordor의 규칙을 따를 수 있게 합니다. 각 릴리스는 플러그인 단독 버전과, Linux, macOS, Windows용 Nethermind를 함께 묶은 번들로 제공됩니다.

버전 v2.3.0.2는 Nethermind 2.3.0을 기반으로 2026-12-09에 릴리스되었습니다. ETC 메인넷의 합의 오류 두 건을 수정했으며, 릴리스 노트는 모든 메인넷 노드에 업그레이드를 권장합니다. `classic`과 `mordor` 구성은 snap 동기화를 사용하고 127.0.0.1:8545에서 JSON-RPC를 제공합니다.

채굴자는 `eth_getWork`와 `eth_submitWork`로 연결합니다. Wasp([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) 규칙은 `forks/wasp` 브랜치에 있으며 아직 어떤 릴리스에도 포함되지 않았습니다. 명령은 [PQAI 페이지](/pqai/#nethermind-etc-plugin)에 있습니다.
