---
title: Core Devs Call 14에서 MESS를 테스트 단계로
summary: 2020-09-25의 Core Devs Call 14는 ECBP-1100(MESS)을 Mordor 테스트 블록과 함께 active로 전환했으며, PirlGuard와 VeriBlock은 건너뛰고 Bitcoin 병합 채굴과 체크포인트를 논의했습니다.
aliases: [Core Devs Call 14]
caption: 몇 주간의 공격 방어 콜 끝에 MESS가 Mordor로 감.
translation: machine
---

2020년 8월의 공격들([[attack-2020-08-c]] 포함) 이후 코어 개발자들은 잇따라 콜을 열었습니다. 2020-08-13의 재무 기금 콜은 IOHK의 재무 기금 제안을 안건으로 올렸습니다([ethereumclassic.org](https://ethereumclassic.org/blog/2020-08-13-core-devs-call-treasury-discussions-initial/)). 2020-08-20과 2020-08-28의 콜에서는 채굴 알고리즘 변경과 그 밖의 51% 대응 제안을 다뤘습니다. 2020-08-28에 RandomX는 거부되었고, Keccak256과 SHA3 제안은 last call로 넘어갔으며, 체크포인트([[ecip-1097]])는 IOHK가 참석하지 않아 건너뛰었습니다([GitHub](https://github.com/ethereumclassic/ECIPs/issues/333)). [[etc-labs]]는 방어 채굴과 Permapoint라는 "최종성 중재 시스템"으로 구성된 자체 계획을 내놓았습니다([The Block](https://www.theblock.co/news/business/2020-08-20-etc-labs-strategy-51-pct-attacks-75437)).

Call 14는 2020-09-25 16:00 UTC에 열렸습니다. [[talha-cross]]가 회의록을 게시했습니다.

> "ECBP 1100은 \"messnet\" 테스트넷에서 시연되었고, 테스트용 mordor 블록 번호와 함께 \"active\"로 전환되며, 메인넷 결정은 테스트넷 진행 상황에 달려 있고, 아직 메인넷 블록 번호는 없음"

PirlGuard([[ecip-1092]])는 "아무도 지지 발언을 하지 않아 건너뛰었습니다". VeriBlock([[ecip-1094]])은 다음 주 발표가 있을 때까지 건너뛰었습니다. Bitcoin 병합 채굴([[ecip-1096]])은 논의되었습니다. 체크포인트는 "하드 포크 또는 선택적으로 소프트 포크가 필요하며, 위원회를 맡을 신뢰할 당사자를 골라야 한다"고 되어 있습니다([ethereumclassic.org](https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions/)). [[ecip-1099]]은 새 블록 번호와 함께 last call에 남았습니다([GitHub](https://github.com/ethereumclassic/ECIPs/issues/362)). MESS는 2020-10-11에 메인넷에 적용되었습니다([[mess-on]]).
