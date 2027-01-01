---
summary: Chippr Robotics의 Scala 3 실행 클라이언트로, IOHK의 Mantis를 이어받아 Etchash 작업 증명으로 Ethereum Classic과 Mordor를 네이티브로 실행합니다.
translation: machine
---

Fukuii는 Input Output이 Ethereum Classic용으로 작성한 Scala 클라이언트 Mantis를 이어갑니다. [[chippr-robotics]]가 유지보수합니다. go-ethereum, Reth, Nethermind, Besu를 기반으로 하지 않은 독자적인 코드베이스이며, Java 25 이상에서 실행됩니다.

버전 1.0.0은 2026-12-28에 릴리스되었습니다. 체인을 새로운 레이아웃으로 저장하므로, 이전 버전을 실행하던 노드는 한 번 다시 동기화해야 합니다. SNAP 동기화는 Ethereum Classic과 Mordor에서 기본으로 켜져 있습니다. 이 릴리스에는 [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)의 Wasp 규칙이 꺼진 상태로 담겨 있으며, 두 네트워크 모두 활성화 블록이 없습니다. 노드는 포크 전에 이후 릴리스가 필요합니다.

JSON-RPC는 다른 클라이언트 대부분이 쓰는 8545가 아니라 127.0.0.1:8546에서 수신합니다. 채굴자는 Stratum으로 노드에 연결할 수 있으며, Stratum은 설정에서 켜기 전까지는 꺼져 있습니다. 프로젝트는 tarball, zip, Java 아카이브, Ubuntu 패키지, Windows 설치 프로그램, 서명된 컨테이너 이미지를 배포합니다. 명령은 [PQAI 페이지](/pqai/#fukuii)에 있습니다.
