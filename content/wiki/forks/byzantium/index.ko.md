---
summary: REVERT, STATICCALL, zk 프리컴파일을 추가한 Ethereum의 2017년 업그레이드입니다. ETC는 폭탄 지연과 보상 삭감 없이 2019년 Atlantis에서 EVM 변경 사항을 채택했습니다.
caption: "REVERT, STATICCALL, zk-SNARK용 프리컴파일."
translation: machine
---

Byzantium은 2017-10-16 Ethereum의 블록 4,370,000에서 활성화되었습니다. `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY`, `STATICCALL` 옵코드, `alt_bn128` 곡선 연산과 모듈러 거듭제곱용 프리컴파일, 영수증의 상태 코드, 엉클을 반영하는 난이도 공식을 추가했습니다. EIP-649는 난이도 폭탄을 늦추고 블록 보상을 5 ETH에서 3 ETH로 줄였습니다.

Ethereum Classic은 2019-09-12 블록 8,772,000의 [[atlantis]]에서 EVM과 영수증 변경 사항, 그리고 EIP-100을 채택했습니다([[ecip-1054]]). EIP-649는 포함되지 않았습니다. ETC는 이미 [[defuse-difficulty-bomb]]에서 폭탄을 제거했으며, 보상은 [[ecip-1017]]에 따라 정합니다.
