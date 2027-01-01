---
title: 상태 코드
summary: HTTP 상태 코드 방식의 1바이트 스마트 컨트랙트 결과 코드 공통 모음인 FISSION 상태 코드. ETC 모범 사례로서 Final 상태입니다.
aliases: [ECIP-1050, ECBP-1050]
translation: machine
---

FISSION의 Brooklyn Zelenka와 Boris Mann이 2018년 12월 ECIP-1050을 작성했습니다. 컨트랙트는 첫 번째 반환값으로 상태 바이트를 반환합니다. 상위 니블은 범주(일반, 권한, 검색 또는 일치, 협상, 가용성 등)를, 하위 니블은 실패, 성공, 대기 중 같은 이유를 나타내므로, 다른 컨트랙트는 사람의 개입 없이 반응할 수 있고 지갑은 번역된 메시지를 보여 줄 수 있습니다.

이 코드는 이유를 담은 `revert`와 나란히 쓰이며 프로토콜 변경이 필요 없습니다. ECIP-1050은 ECBP(모범 사례)이며 상태는 Final입니다.
