---
title: The DAO 소프트 포크의 제안과 폐기
summary: 2016-06-24에 Geth 1.4.8과 Parity 1.2.0은 채굴자들이 DAO 자금을 동결하는 소프트 포크에 투표할 수 있게 했으나, 2016-06-28에 서비스 거부 결함이 드러난 뒤 블록 1,800,000에서 투표는 부결되었습니다.
aliases: [DAO Wars 소프트 포크]
caption: 채굴자들이 DAO 자금 동결에 투표하다가 DoS 결함 때문에 폐기함.
translation: machine
---

2016-06-24에 Péter Szilágyi는 코드명 "DAO Wars"인 Geth 1.4.8을 발표하고, Parity 1.2.0에도 비슷한 메커니즘이 있다고 밝혔습니다. `--dao-soft-fork`로 Geth를 시작한 채굴자는 블록 가스 한도를 "Pi million 쪽으로" 낮추었고, 나머지는 470만으로 유지했습니다. 결정 블록 1800000의 가스 한도가 4M 이하이면, 업데이트된 클라이언트는 모든 DAO에서 자금을 내보내는 DAO 트랜잭션을 차단하고, 화이트리스트에 오른 몇몇 계정만 자금을 돌려줄 수 있게 할 예정이었습니다([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). Coinfox는 "이것이 제대로 시험되었을 리가 없어 보인다"고 말한 Reddit 이용자를 인용했습니다([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

2016-06-28에 Tjaden Hess, River Keefer, Emin Gün Sirer는 서비스 거부 공격 경로를 보여 주었습니다. 이 포크에서는 DAO를 건드리는 트랜잭션이 "실행에 실패하지만 가스는 부과되지 않습니다"([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). 같은 날 Felix Lange의 보안 경보는 채굴자들에게 geth 1.4.7을 실행하거나, 1.4.8을 해당 플래그 없이 실행하라고 알렸습니다([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). 2016-06-30 16:38 UTC에 채굴된 블록 1,800,000의 가스 한도는 4,712,388이었으므로 포크는 활성화되지 않았습니다([Blockscout](https://etc.blockscout.com/block/1800000)).

ethereumclassic.org 타임라인에 따르면 채굴자들은 "이를 사용하지 않기로 재빨리 결정"했고, 남은 선택지는 "논란 많은 하드 포크"였습니다([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). 그것이 [[dao-fork]]가 되었습니다.
