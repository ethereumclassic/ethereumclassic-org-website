---
summary: "Ethereum Classic과 Mordor 테스트넷을 위한 Go 클라이언트. 상위 릴리스를 병합하는 go-ethereum의 하위 프로젝트이며, Diego LL이 관리합니다."
translation: machine
---

Core-Geth는 [go-ethereum](https://github.com/ethereum/go-ethereum)의 하위 프로젝트로, 상위의 RPC, CLI, 저장소 구조를 그대로 유지하면서 Ethereum Classic, Mordor 테스트넷, 그 밖의 작업 증명 체인을 위한 설정을 더합니다. Ethereum Classic Core는 2020-03-05에 이를 go-ethereum의 배포판으로 발표했습니다. 2020-05-21에는 ETC Labs Core가 Parity에서 Core-Geth로 옮기는 노드 운영자를 위한 가이드를 냈습니다.

[[etc-cooperative]]는 2021-12-22에 Core-Geth 개발에 자금을 대고 있다고 발표했습니다. 지금은 [[diego-ll]]이 클라이언트를 관리합니다. 릴리스는 `etclabscore/core-geth` 저장소에서 LGPL-3.0으로 배포되며, Linux, macOS, Windows와 여러 ARM 대상용 빌드가 있습니다. 이 글을 쓰는 시점의 최신 릴리스는 2026-08-14에 나온 v1.12.23으로, go-ethereum의 지연된 p2p 메시지 디코딩을 백포트했습니다.

클라이언트는 snap 또는 full 모드로 동기화하며, `--gcmode archive`로 전체 이력을 보관합니다. [[ecip-1100]] 본문은 `etclabscore/core-geth`를 MESS의 참조 구현으로 삼습니다.

Wasp([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) 작업은 `forks/wasp` 브랜치에 있으며, 2026-12-28 기준으로 어떤 릴리스에도 포함되지 않았습니다. 네트워크의 노드 대부분은 Core-Geth를 실행하며, 다른 네 클라이언트의 명령어는 [PQAI 페이지](/pqai/)에 있습니다.
