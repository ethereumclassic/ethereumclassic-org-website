---
summary: 수정하지 않은 업스트림 Reth 위에 자체 작업 증명 동기화, 채굴, ETC 규칙을 얹은, Ethereum Classic과 Mordor용 Rust 클라이언트.
translation: machine
---

Retc는 Rust로 작성된 Ethereum 클라이언트 [Reth](https://github.com/paradigmxyz/reth) 위에서 Ethereum Classic과 Mordor를 실행합니다. Reth에는 작업 증명이 없으므로, Retc는 자체 동기화, Etchash 검증, 채굴을 제공하며 Reth의 코드는 수정하지 않습니다. Apache 2.0 및 MIT 라이선스로 제공됩니다.

프로젝트는 이를 실험적인 것으로 다뤄야 할 새 코드라고 밝힙니다. 첫 릴리스 v0.1.0은 2026-12-31에 나왔으며 Linux와 Apple 실리콘 Mac용 바이너리가 있습니다. 소스에서 빌드하려면 Rust 1.100 이상이 필요합니다. snap 동기화는 없습니다. 노드는 제네시스부터 체인을 다시 실행하거나, 프로젝트가 공개하는 스냅샷을 `retc download`로 받아 시작합니다.

채굴자는 `eth_getWork`와 `eth_submitWork`로 연결합니다. Wasp([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) 규칙은 `forks/wasp` 브랜치에 있습니다. 명령은 [PQAI 페이지](/pqai/#retc)에 있습니다.
