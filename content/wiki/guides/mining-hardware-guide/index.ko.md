---
title: "채굴 하드웨어 가이드"
summary: "Ethash의 ECIP-1099 변형인 Etchash로 ETC를 채굴하는 하드웨어. GPU 메모리와 DAG, Etchash를 지원하는 ASIC을 다룹니다."
translation: machine
---

Ethereum Classic은 Ethereum이 2022-09-15에 지분 증명으로 전환하기 전까지 Ethereum을 채굴하던 하드웨어와 소프트웨어로 채굴합니다. 시작하려면 Ethereum Classic을 지원하는 [채굴 풀](/mining-pools/)에 연결하세요.

## Etchash

Ethereum Classic의 채굴 알고리즘은 Ethereum의 Ethash를 한 가지만 조금 바꾼 것입니다. 2020년 말 [Thanos 업그레이드](/blog/2020-11-27-thanos-hard-fork-upgrade/) 때 ETC는 [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)를 구현했고, 이로써 Ethash는 Etchash로 알려진 알고리즘이 되었습니다.

DAG는 채굴자가 메모리에 올려 두는 데이터 세트이며, 체인과 함께 커집니다. 2020년에 Ethereum의 DAG가 4 GB를 넘어서면서 메모리가 4 GB인 GPU는 더 이상 ETH를 채굴할 수 없게 되었습니다. Ethereum Classic은 이런 카드가 몇 년 더 ETC를 채굴할 수 있도록 이 변경을 적용했습니다.

## 하드웨어 요구 사항

Ethereum Classic을 수익성 있게 채굴하는 데 쓸 수 있는 하드웨어는 크게 두 가지입니다.

### GPU

Ethereum Classic 채굴에 가장 좋은 그래픽 카드는 해시레이트 대비 전력을 가장 적게 쓰는 카드입니다. 또한 카드의 메모리는 DAG보다 커야 하는데, DAG는 2026-10-27에 4.34 GB였으므로 4 GB 카드는 더 이상 쓸 수 없습니다. GPU를 고르기 전에 Etchash 채굴에 관한 리뷰를 찾아보세요. 인터넷에서 "Best GPUs for mining Ethereum Classic in [올해 연도]"를 검색하면 추천을 볼 수 있고, 더 많은 정보는 [[whattomine|WhatToMine]]([GPU 코인 목록](https://whattomine.com/coins?e4g=true))에서 확인할 수 있습니다.

### ASIC

ASIC(주문형 반도체, Application Specific Integrated Circuit)은 이름 그대로 특정 알고리즘 하나만 채굴하도록 설계해 특별히 만든 칩입니다. 처음에는 DAG가 메모리를 많이 요구하는 탓에 Ethash가 ASIC에 꽤 저항성이 있었지만, 수익이 나는 모든 알고리즘이 그렇듯 시간이 지나자 Ethash용 ASIC을 만들 큰 유인이 생겼고, 실제로 시장에 나왔습니다.

Ethereum Classic용 ASIC 채굴기는 여러 종류가 나와 있으며, 인터넷에서 "Ethash ASIC Miners"를 검색해 찾을 수 있습니다. Etchash를 지원하는지는 제조사 사양에서 확인하세요.

## 지원

ETC 커뮤니티의 다른 채굴자들에게 도움과 조언을 더 얻고 싶다면 [Discord](/channels/)의 #mining 채널에 문의하세요.

## 2026년의 DAG 크기

[[ecip-1099]]는 [[thanos]] 업그레이드에서 블록 11,700,000부터 에포크 길이를 30,000 블록에서 60,000 블록으로 두 배 늘렸고, 이로써 DAG가 절반으로 줄고 증가 속도도 느려졌습니다. 이 제안은 4 GB 카드가 3년 더 채굴할 수 있으리라고 예상했습니다. 2026-10-27 [minerstat](https://minerstat.com/dag-size-calculator)은 에포크 427의 Etchash DAG를 4.34 GB로 집계했습니다. DAG가 6 GB를 넘는 시점에 대한 minerstat의 추정은 2032-04-09입니다.
