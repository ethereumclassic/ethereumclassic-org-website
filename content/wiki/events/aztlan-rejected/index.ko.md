---
title: Aztlán 업그레이드 폐기
summary: 2020-02-26 코어 개발자 콜에서는 EIP-2200 문제로 두 테스트넷이 모두 망가진 뒤 Aztlán, 그 Phoenix 수정안, 테스트넷 패치를 거부하고 Phoenix를 처음부터 새로 작성하기로 합의했습니다.
caption: EIP-2200 버그로 Aztlán이 무산되고 Phoenix를 새로 시작함.
translation: machine
---

Aztlán([[ecip-1061]])은 EIP-1884 없이 EIP-2200을 ETC에 도입했으며 [[mordor|Mordor]]와 [[kotti|Kotti]] 테스트넷에서 가동되었습니다. 그 뒤 수정안이 쌓여 갔습니다. 2020-02-20에 [[meowsbits]]가 일련의 경과를 정리했습니다. [[ecip-1078]]는 EIP-2200을 EIP-1283과 EIP-1706으로 바꾸었고, Greg는 go-ethereum, Multi-Geth, Parity에 EIP-2200이 잘못 구현되었다고 보았으며, 클라이언트는 패치되었습니다. 이 수정은 "Kotti와 Mordor를 망가뜨릴" 것이었기 때문에 [[ecip-1086]]가 테스트넷을 위한 예외 허용을 제안했습니다([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)).

> "그래서 이제는 EIP2200이 원래 무엇을 하려던 것인지 아무도 확실히 알지 못합니다."

2020-02-21에 [[talha-cross]]는 "보안 및 안정성 우려 때문에, 그리고 phoenix 제안을 처음부터 새로 작성하는 작업으로 넘어가기 위해" 세 가지를 모두 거부하는 풀 리퀘스트를 열었습니다([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). 콜은 2020-02-26 13:00 UTC에 Discord에서 열렸습니다([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)). 회의록에는 "aztlan(1061), phoenix fix(1078), testnet fix(1086) 거부에 대한 전반적인 합의", [[ecip-1088]]를 last call로 옮기는 데 대한 대략적인 합의, 테스트넷을 "agharta 체인으로 되돌리기"가 기록되어 있습니다([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)). [[yaz-khoury]]는 15:16 UTC에 거부안을 병합했습니다([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). 새 [[phoenix]] 포크는 이후 메인넷 블록 10,500,839로 정해졌습니다([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)).
