---
title: Phoenix EVM 및 프로토콜 업그레이드("Aztlán fix")
summary: EIP-2200을 EIP-1283 및 EIP-1706으로 바꾸고 SELFBALANCE를 추가하며, 메인넷에서 ECIP-1061과 함께 활성화하려던 2020년 Aztlán 수정안. 거절되었습니다.
aliases: [ECIP-1078]
translation: machine
---

Bob Summerwill([[bob-summerwill]])은 Wei Tang의 [[ecip-1061]] 구현에서 Aztlán 본문이 2019-11-27 코어 개발자 콜의 합의와 일치하지 않는다는 점이 드러난 뒤 2020-01-19에 ECIP-1078을 작성했습니다. 하드 포크 블록에서 EIP-2200을 비활성화하고, EIP-1283을 EIP-1706과 함께 활성화하며, [[ecip-1080]]의 SELFBALANCE 옵코드를 추가하는 내용이었습니다. 제안된 블록은 Mordor 976,231, Kotti 2,208,203, 메인넷 10,500,839였으며, 메인넷 블록은 Aztlán과 같습니다.

2020-02-05 코어 개발자 콜에서는 이를 가장 유력한 수정안으로 논의했습니다. 테스트넷 활성화에서 클라이언트 간 불일치가 드러나자, 2020-02-26 콜은 대신 새 하드 포크를 선택했고, ECIP-1078은 거절되고 Phoenix([[ecip-1088]])가 채택되었습니다.
