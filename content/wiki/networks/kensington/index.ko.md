---
title: Kensington 테스트넷
summary: 2019년 6월에 여러 클라이언트에서 Atlantis 업그레이드를 시험하려고 만들었고 그해 10월 Mordor로 대체된 단명한 Ethash 작업 증명 테스트넷입니다.
translation: machine
---

Kensington은 메인넷에 앞서 [[atlantis]]를 시험하기 위한 임시 작업 증명 테스트넷이었습니다. 구성 파일은 2019-06-04에 [eth-classic/kensington](https://github.com/eth-classic/kensington) 저장소에 올라왔으며, Atlantis는 블록 100에 설정되었습니다([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)).

[Mordor 출범 게시글](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)은 이를 이렇게 소개합니다.

> 2019년 제네시스, Ethash 작업 증명, Görli Testnet Initiative & ChainSafe, `Atlantis`의 임시 테스트, Morden - 시작 Nonce = Kensington, 모든 클라이언트 지원

제네시스 파일은 체인 ID 1337과 네트워크 ID 88을 지정합니다([Multi-Geth 제네시스](https://github.com/eth-classic/kensington/blob/master/mgeth.json)). 체인 ID 1337은 여러 로컬 개발 체인의 기본값이기도 하므로, Kensington을 아직 저장해 둔 지갑은 둘을 혼동합니다. Parity Ethereum 2.4.7, Geth Classic 6.0.6, Multi-Geth 1.9.1 이상이 참여할 수 있었습니다.

2019년 10월, 저장소는 [[mordor]]가 이를 대체했다는 내용으로 업데이트되었습니다.
