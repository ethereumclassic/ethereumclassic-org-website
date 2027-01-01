---
title: Multi-Geth, Ethereum Classic 추가
summary: 2018-04-02에 여러 네트워크를 위한 go-ethereum 포크인 multi-geth의 개발자들이 Ethereum Classic 알파 지원을 발표했고, 2018-04-08에 릴리스 v1.8.4에 담겨 나왔습니다.
caption: 다중 네트워크 go-ethereum 포크가 ETC 알파 지원을 추가.
translation: machine
---

2018-04-02에 Reddit 계정 ellaismer는 r/EthereumClassic에 "다른 블록체인 프로젝트의 개발자들"인 자신의 팀이 multi-geth를 만들었다고 알렸습니다. 이는 "Ethereum Foundation 버전에서 포크한 go-ethereum 클라이언트로, 업스트림 변경을 긴밀히 따라가면서 여러 Ethereum 네트워크를 지원하는 것을 목표"로 했습니다. 글은 "Ethereum Classic 네트워크에 대한 알파 지원을 방금 추가했다"고 했습니다. ETC 지원은 아직 릴리스에 없어서, 테스터들은 소스에서 빌드해 `--classic` 플래그로 실행했습니다([Reddit](https://www.reddit.com/r/EthereumClassic/comments/88y77k/multigeth_a_goethereum_client_with_support_of/)).

2018-04-08에는 릴리스 v1.8.4가 뒤따랐고 "실험적 Ethereum Classic 네트워크 지원"을 항목에 올렸습니다([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.8.4)). 프로젝트 README는 메인테이너로 Code Shelter, [[godel-labs]], [[wei-tang]]을 꼽습니다([GitHub](https://github.com/multi-geth/multi-geth)).

2020-03-05에 [[etc-core]]는 "지난 한 해 동안" Multi-Geth를 유지 관리해 왔으며 이제는 "Multi-Geth와 차별화해 가는 클라이언트"인 [[core-geth]]를 유지 관리한다고 썼습니다. 그리고 "저희의 Multi-Geth 릴리스를 쓰는 사용자는 Core-Geth로 이전해 주세요"라고 요청했습니다([ETC Core](https://medium.com/etc-core/core-geth-a-distribution-of-go-ethereum-with-many-flavors-a80fc29ca17a)). 현재 Multi-Geth README는 메인테이너들이 "ETC 지원을 중단하기로 하는 어려운 결정을 내렸다"고 밝힙니다([GitHub](https://github.com/multi-geth/multi-geth)). [[openethereum-drops-etc]]도 참고하세요.
