---
summary: 2019-09-12 블록 8,772,000에서 진행된 ETC 업그레이드로, REVERT, STATICCALL, 영수증 상태 코드 등 Spurious Dragon과 Byzantium의 변경 사항을 추가했습니다.
caption: "Byzantium의 EVM 변경 사항을 들여옴."
translation: machine
---

Atlantis는 아직 적용되지 않았던 Ethereum의 Spurious Dragon과 Byzantium 변경 사항을 Ethereum Classic에 도입했습니다. meowsbits가 작성한 [[ecip-1054]]에 명시된 대로 2019-09-12 블록 8,772,000에서 활성화되었습니다.

이 업그레이드로 열 가지 EIP가 적용되었습니다. Spurious Dragon에서는 상태 트라이 정리(EIP-161)와 컨트랙트 코드 크기 제한(EIP-170)을 가져왔습니다. Byzantium에서는 `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY`, `STATICCALL` 옵코드, `alt_bn128`과 모듈러 거듭제곱 프리컴파일, 영수증의 트랜잭션 상태 코드(EIP-658), 엉클을 반영하는 난이도 조정(EIP-100)을 가져왔습니다.

Constantinople의 기능은 이 변경 사항들을 따로 시험할 수 있도록 일부러 제외했으며, 이후 [[agharta]]에서 도입되었습니다. Atlantis는 메인넷에 앞서 2019년 6월과 7월에 [[kensington|Kensington]] 블록 100, [[kotti]] 블록 716,617, [[morden|Morden Classic]] 블록 4,729,274에서 실행되었습니다.

공지: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
