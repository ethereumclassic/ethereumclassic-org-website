---
title: ETC, ProgPoW 거부
summary: 2019-11-21의 코어 개발자 콜에서 ECIP-1070 ProgPoW를 거부한다는 대략적 합의에 이르렀고, Keccak-256 제안인 ECIP-1049는 결론 없이 남았습니다.
caption: 코어 개발자들이 ProgPoW를 거부하고 Keccak은 미결로 남김.
translation: machine
---

2019-11-21 13:00 UTC에 ETC Discord에서 열린 콜은 [[ecip-1049]] (SHA-3), [[ecip-1070]] (ProgPoW), Ethash 유지라는 세 가지 선택지를 검토했습니다. 회의록에서 [[yaz-khoury]]는 "ETH에 분명한 신호를 보내고 거부해야 한다"고 말했습니다. Greg는 "업스트림 클라이언트에 있으니 적어도 검토는 해야 한다"고 했고, Alex는 ProgPoW가 "계속 손봐야 하고 엄청난 보안 구멍"이라고 했으며, [[wei-tang|Wei]]는 "나중에 허용할 수 있는 열린 절차"를 요청했습니다. 결과는 "거부한다는 대략적 합의, 다만 누군가 앞장서면 다시 초안으로 되돌릴 수 있음"이었습니다. Keccak-256에 대해서는 회의록에 "아직 결론 없음"이라고 적혀 있습니다([issue 174](https://github.com/ethereumclassic/ECIPs/issues/174)).

ECIP-1070을 Rejected로 표시하는 Khoury의 풀 리퀘스트는 같은 날 17:13 UTC에 병합되었습니다([PR 193](https://github.com/ethereumclassic/ECIPs/pull/193)). AMBCrypto는 IfDefElse의 익명 개발자들이 기여자 라이선스 계약에 서명하지 않으려 해서 [[bob-summerwill]]이 "향후 소송 가능성"을 제기했던 이전 블로그 글을 인용했습니다. [[etc-labs]]의 CEO Terry Culver는 AMBCrypto에 이메일로 "ETC는 채굴 알고리즘 변경을 고려하지 않고 있다"고 말했습니다([AMBCrypto](https://eng.ambcrypto.com/ethereum-classic-rejects-progpow-while-sha-3-gains-majority-support/)).
