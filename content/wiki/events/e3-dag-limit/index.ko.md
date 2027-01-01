---
title: DAG가 커지며 Antminer E3가 ETC에서 이탈
summary: ETC가 약 3.56 GB의 DAG를 가진 Ethash 에포크 328에 도달한 2020-02-21부터, Bitmain의 4 GB Antminer E3의 ETC 해시레이트는 약 180 MH/s에서 30 MH/s로 떨어졌고, 이 상태는 2020-03-17에 새 펌웨어가 나올 때까지 이어졌습니다.
caption: DAG가 Antminer E3의 4 GB 메모리를 넘어섬.
translation: machine
---

[[2miners]]는 2020-02-21 금요일에 자사 ETC 풀에서 [[antminer-e3|Antminer E3]] 장비가 느려졌다는 보고를 받기 시작했습니다. 이 기기의 사양은 180 MH/s이지만 사용자들은 30 MH/s를 확인했고, "전 세계의 모든 Ethereum Classic(ETC) 풀이 같은 해시레이트 하락을 보고"한 반면 ETH 채굴에는 영향이 없었습니다. ETC는 에포크 328, ETH는 318이었습니다. Bitmain 고객 지원은 "E3 채굴기는 4G 그래픽카드"이며 "DDR 용량이 상한에 도달했다"고 답했습니다([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). 에포크 하나가 30,000블록이므로, 에포크 328은 2020-02-21 22:41 UTC에 채굴된 블록 9,840,000에서 시작되었습니다([Blockscout](https://etc.blockscout.com/block/9840000)). CoinGeek은 ETC의 DAG를 약 3.56 GB로 추산했고, Ethereum은 3.48 GB였습니다([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)).

[[bitmain]]은 2020-03-17에 새 펌웨어를 배포했고, 2Miners는 이를 시험해 E3가 다시 ETC를 채굴할 수 있음을 확인했습니다([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Cointelegraph는 2020-03-30의 Bitmain 블로그 글에 따르면 이 펌웨어가 DDR 메모리 사용을 늘려 E3의 최종 예상 블록 높이를 11,400,000으로 정했으며, 이에 따라 2020년 10월 무렵까지 Ether 채굴을 계속할 수 있다고 보도했습니다([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)).

2020년 9월에 [[ecip-1099]]은 "4GB GPU가 구식이 되어 가고 있다"며 에포크 길이를 30,000블록에서 60,000블록으로 두 배 늘리자고 제안했습니다. 메인넷 활성화는 블록 11,700,000으로 정했으며([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)), 이것이 [[thanos]] 업그레이드입니다.
