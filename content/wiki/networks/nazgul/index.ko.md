---
title: Nazgul 테스트넷
summary: 2019년 8월의 임시 Ethash 작업 증명 테스트넷으로, Whiteblock과 함께 Atlantis 업그레이드의 부하 테스트에 사용되었고 그해 10월 Mordor로 대체되었습니다.
translation: machine
---

Nazgul은 [[atlantis]]가 메인넷에 적용되기 전에 부하를 주기 위해 만든 단명한 작업 증명 테스트넷이었습니다. 구성은 2019-08-20에 [eth-classic/nazgul](https://github.com/eth-classic/nazgul) 저장소에 올라왔으며, Atlantis는 블록 0부터 활성화되었습니다. [Mordor 출범 게시글](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)은 이를 이렇게 설명합니다.

> 2019년 제네시스, Ethash 작업 증명, Görli Testnet Initiative & Whiteblock, `Atlantis`의 스트레스 테스트, 임시 테스트넷

체인 사양은 체인 ID 1447과 네트워크 ID 88을 지정합니다([Parity 체인 사양](https://github.com/eth-classic/nazgul/blob/master/parity.json)). Parity Ethereum 2.5.6, Geth Classic 6.0.8 또는 Multi-Geth 1.9.2가 필요했습니다. 별도의 저장소에는 [체인 상태 스냅샷](https://github.com/eth-classic/fork.nazgul.etc)이 보관되어 있습니다.

2019년 10월, 저장소는 [[mordor]]가 이를 대체했다는 내용으로 업데이트되었습니다.
