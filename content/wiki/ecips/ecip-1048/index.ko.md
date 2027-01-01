---
title: Clique 권위 증명 합의 프로토콜
summary: Ethereum의 EIP-225에서 가져온 Clique 권위 증명 합의로, 2019년 여러 클라이언트가 참여하는 ETC 테스트넷 Kotti를 위해 채택되었습니다.
aliases: [ECIP-1048]
translation: machine
---

Clique는 2017년 Ethereum의 작업 증명 테스트넷 Ropsten이 스팸 공격을 받은 뒤 Péter Szilágyi가 go-ethereum을 위해 [EIP-225](https://github.com/ethereum/EIPs/issues/225)로 작성했습니다. 승인된 서명자들이 돌아가며 블록을 봉인하고, 서명자들이 투표로 다른 서명자를 추가하거나 제외합니다. 기존 헤더 필드를 사용하므로 클라이언트는 적은 코드로 이를 추가할 수 있습니다.

[[talha-cross]]는 2019-01-07 "in preparation of the Kotti cross-client proof-of-authority testnet"(Kotti 크로스 클라이언트 권위 증명 테스트넷을 준비하기 위해) 이를 ECIP-1048로 채택하는 [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7)을 열었습니다. 2019-01-14에 병합되었으며 상태는 Final입니다. [[kotti|Kotti]] 테스트넷이 이 방식으로 운영됩니다.
