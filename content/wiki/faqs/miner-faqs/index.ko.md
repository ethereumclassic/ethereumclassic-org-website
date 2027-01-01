---
title: "채굴자 FAQ"
summary: "Ethereum Classic 작업 증명 블록체인을 채굴하려는 분들을 위한 자주 묻는 질문."
translation: machine
---

> 여기서 질문의 답을 찾지 못했나요? ETC 커뮤니티 [Discord](/channels/) 서버에서 물어보세요. 특히 ETC Discord의 `#trading` 채널이 도움이 될 것입니다.

채굴자이거나 ETC 채굴 방법을 배우고 싶나요? 이 페이지가 여러분을 위한 곳입니다.

## ETC를 채굴하려면 어떤 하드웨어가 필요한가요? {#what-hardware-do-i-need-to-mine-etc}

Ethereum Classic 채굴에 쓸 수 있는 하드웨어는 크게 GPU와 ASIC 두 가지이며, 각각 선택지가 많습니다. 무엇을 쓸지 정하는 방법에 관한 짧은 가이드는 [채굴 하드웨어](/mining-hardware-guide/) 섹션에 있습니다.

## ETC 채굴에는 어떤 소프트웨어를 쓸 수 있나요? {#what-software-can-i-use-to-mine-etc}

운영 체제에 따라 여러 선택지가 있습니다. 자신에게 맞는 도구는 [채굴 소프트웨어](/mining-software/)에서 찾아보세요. 인터넷에서 "How to mine Ethereum Classic"을 검색하면 동영상 튜토리얼도 찾을 수 있습니다.

## 전에는 ETH를 채굴했습니다. ETC로 바꾸려면 무엇을 해야 하나요? {#switching-from-mining-eth}

Ethereum은 2022-09-15 머지와 함께 작업 증명 채굴을 멈췄습니다. ETC는 에포크 길이를 두 배로 늘린 Ethash의 한 버전인 Etchash(ECIP-1099, 블록 11,700,000부터 적용)를 쓰기 때문에 같은 GPU와 ASIC이 그대로 동작합니다. 채굴기를 ETC를 지원하는 풀로 향하게 하기만 하면 됩니다.

## 채굴 풀이란 무엇인가요? {#what-is-a-mining-pool}

Ethereum Classic은 해시레이트가 크기 때문에, 작은 솔로 채굴자가 운 좋게 혼자서 블록을 채굴할 가능성은 매우 낮습니다. 그래서 대규모 채굴 운영이 아니라면 솔로 채굴자는 대개 채굴 풀에 들어가, 기여한 해시레이트에 비례해 더 작지만 더 꾸준한 보상을 받습니다.

## ETC를 지원하는 채굴 풀은 어디인가요? {#which-mining-pools-support-etc}

Ethereum Classic을 지원하는 풀 목록은 [채굴 풀](/mining-pools/) 섹션에, 각 풀의 규모에 관한 지표는 [네트워크 모니터](/network-monitors/) 섹션에 있습니다.

## 어느 채굴 풀이 가장 좋은가요? {#which-mining-pool-is-best}

수수료가 낮고 블록을 꽤 꾸준히 찾을 만큼 큰 풀을 고르세요. 가장 큰 풀에 꼭 들어갈 필요는 없습니다. 여러 풀에 해시레이트가 고르게 나뉘어야 Ethereum Classic의 탈중앙화가 유지되기 때문입니다.

## ETC 채굴은 수익이 나나요? {#is-it-profitable-to-mine-etc}

지금 ETC 해시레이트의 대부분은 GPU보다 훨씬 효율적으로 채굴하는 Etchash ASIC에서 나옵니다. 채굴로 수익이 나는지는 하드웨어의 효율과 규모, 그리고 무엇보다 전기 요금에 달려 있습니다.

일부 사용자는 손해를 보면서도 채굴을 택하기도 합니다. 출처 이력이 전혀 없는 "새" ETC를 트랜잭션에 쓸 수 있기 때문입니다.

::see-also{ids="is-etchash-asic-resistant ecip-1099"}

## Ethereum Classic의 채굴 알고리즘은 무엇인가요? {#which-mining-algorithm}

Ethereum Classic은 [Etchash](https://github.com/eth-classic/etchash) 채굴 알고리즘을 씁니다. Ethereum의 Ethash에서 에포크 길이를 두 배로 늘려 DAG가 절반 속도로 자라게 한 버전입니다([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), 2020-11-28 블록 11,700,000의 Thanos 업그레이드부터 적용). 머지 이전 ETH 채굴에 쓰던 하드웨어로 ETC도 채굴할 수 있습니다.

## Ethereum Classic의 블록 보상은 얼마인가요? {#what-is-the-block-reward}

채굴자 수입의 주된 원천은 ECIP-1017로 정해진 고정 기본 보상입니다. Bitcoin의 반감기와 비슷하게 500만 블록마다 보상이 20%씩 줄며, 2026-07-22 블록 25,000,001부터는 블록당 1.6384 ETC입니다.

채굴자가 수익성을 계산할 때 고려해야 할 추가 수입원이 세 가지 더 있으며, 대부분 네트워크 사용량에 따라 달라집니다.

- 트랜잭션 수수료
- 엉클 비율
- MEV (채굴자 추출 가능 가치)

## Ethereum Classic의 채굴 알고리즘은 ASIC에 저항성이 있나요? {#is-etchash-asic-resistant}

Ethash는 원래 메모리 요구량이 크도록 설계되었습니다. Bitcoin의 SHA256 알고리즘용으로 만든 것 같은 ASIC을 쓸모없게 만드는 것이 목표였습니다.

시간이 지나면서 [ASIC 저항성이라는 것은 존재하지 않는다](https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/)는 사실이 드러났습니다. 결국 수익이 나는 채굴 알고리즘이라면 어떤 것이든 칩 설계자들이 그 알고리즘에 맞춘 최적화를 내놓을 유인이 생기며, Ethash에서도 그런 일이 일어났습니다(그리고 Etchash가 이를 물려받았습니다).

현재 Etchash ASIC은 여러 제조사가 판매하고 있습니다. [[bitmain|Bitmain]]의 Antminer E9 시리즈는 2022년 7월에 출시되었고, [[jasminer|Jasminer]]는 X4와 X16 시리즈를 만듭니다. 이들은 같은 해시레이트를 내는 데 GPU보다 전력을 적게 씁니다.

::see-also{ids="ecip-1099 is-it-profitable-to-mine-etc"}

## ETC 블록 보상 중 몇 퍼센트가 채굴자에게 가나요? {#how-much-reward-goes-to-miners}

100%입니다. 블록 보상의 일부를 중앙화된 재무 기금으로 보내는 다른 많은 프로젝트와 달리, ETC는 이 점에서 완전히 중립을 지킵니다. 2021년에 이런 [재무 기금 제안](https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098)이 나왔지만 ETC 커뮤니티가 거부했습니다.

::see-also{ids="ecip-1098 ecip-1017"}

## Ethereum Classic이 채굴 알고리즘을 SHA3로 바꾸나요? {#is-etc-switching-to-sha3}

아니요. ETC의 채굴 알고리즘을 Keccak-256(SHA3)으로 바꾸자는 2019년 제안 ECIP-1049는 철회되었습니다.

Ethereum이 지분 증명으로 전환하기 전에는 ETC를 SHA3로 바꾸자는 논의가 이어졌습니다. 머지 이후 체인을 51% 공격하는 데 쓰일 수 있는 잠재 해시레이트의 "홍수(The Flood)"를 막자는 것이 이유 중 하나였습니다.

머지 이후 ETC는 공격을 받기는커녕 Ethash 계열 채굴 알고리즘의 "최상위 포식자"가 되었고, 51% 공격은 훨씬 어려워졌습니다. 완전히 새로운 SHA3 알고리즘으로 바꾸면 이 안전한 위치를 잃게 되므로, 이 문제는 더 이상 활발히 논의되지 않습니다.

::see-also{ids="ecip-1049"}

## ETC가 앞으로 지분 증명으로 전환할까요? {#will-etc-switch-to-proof-of-stake}

Ethereum Classic의 어떤 변경이든 기술적으로는 *가능*하지만, 검열 저항성 면에서 작업 증명이 우월하다는 합의가 이미 자리 잡았기 때문에 지분 증명으로의 전환은 사실상 불가능합니다. Ethereum Classic에 지분 증명을 들여오자는 제안은 처음부터 웃음거리가 될 것이고, 억지로 클라이언트 코드에 넣는다면 체인이 둘로 갈라질 것입니다. 무슨 일이 일어나든 작업 증명에 남는 Ethereum Classic이 있을 것이므로, PoS를 도입하려는 시도는 대부분 헛수고가 됩니다.

자세한 내용은 [작업 증명](/why-proof-of-work/) 섹션에서 읽어 보세요.

## 엉클 블록이란 무엇인가요? {#what-is-an-uncle}

여러 채굴자가 블록체인에 블록을 올리려고 경쟁합니다. 그러다 보면 경쟁에서 지는 채굴자가 생기기 마련입니다. 블록체인은 블록체인을 더 안전하게 만들기 위해 진 블록을 참조합니다. 이렇게 블록체인의 보안에 기여하는 진 블록을 *엉클*(삼촌)이라고 부릅니다. 블록에는 앞선 *부모* 블록이 있다는 데서 나온 이름입니다. 진 블록은 부모는 아니지만 여전히 부모와 관련이 있습니다. 그래서 삼촌과 같은 셈입니다.

- [All About Ethereum - Uncles](https://youtu.be/iIhxtuIhT_g)
