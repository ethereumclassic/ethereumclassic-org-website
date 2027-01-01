---
summary: 업스트림 go-ethereum을 따라가며 ETC 메인넷(--classic)과 Mordor의 네이티브 지원을 더한, Diego LL의 Go ETC 클라이언트.
translation: machine
---

Go Ethereum Classic의 줄임말인 Getc는 [go-ethereum](https://github.com/ethereum/go-ethereum)의 포크로, 그 최신 릴리스를 따라가며 Ethereum Classic과 Mordor의 규칙을 추가합니다. [[diego-ll]]이 유지보수하며, 더 오래된 go-ethereum을 기반으로 한 [[core-geth]]도 함께 유지보수합니다. 2016년부터 2019년까지의 Classic Geth 릴리스는 이보다 앞선 별도의 포크에서 나왔습니다.

버전 v1.17.12-etc.1은 2026-12-23에 Linux, macOS, Windows용으로 릴리스되었습니다. 채굴 시 800만의 블록 가스 한도를 목표로 하며 `trace_` API를 추가합니다. 합의 규칙은 바뀌지 않았습니다.

Core-Geth가 기본 설정으로 만든 데이터 디렉터리를 새로 동기화하지 않고 열 수 있지만, 처음 시작할 때 저장된 설정을 다시 쓰므로 먼저 디렉터리를 백업하세요. 기본 폴더는 일반 Geth가 쓰는 폴더이므로 `--datadir`를 지정하세요. Wasp([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) 규칙은 `forks/wasp` 브랜치에 있으며 아직 어떤 릴리스에도 포함되지 않았습니다. 명령은 [PQAI 페이지](/pqai/#geth-classic)에 있습니다.
