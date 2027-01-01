---
title: Carbonvote가 하드 포크 기본값을 결정
summary: 2016-07-16 블록 1,894,000에서 집계한 Carbonvote 코인 투표는 The DAO 하드 포크 찬성 약 396만 ETH, 반대 58만 ETH였고, Geth는 포크를 기본값으로 정했습니다.
aliases: [Carbonvote]
caption: 코인 투표로 The DAO 포크가 기본으로 켜짐.
translation: machine
---

2016-07-15에 [[jeffrey-wilcke]]는 [[ethereum-foundation]] 블로그에 "커뮤니티 도구인 carbonvote를 사용해 Geth의 기본 포크 옵션을 정하겠다"며 블록 1894000에서 표를 집계한다고 썼습니다([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)). 포크는 2016-07-14의 Christoph Jentzsch 사양을 따르기로 했는데, 이 사양은 블록 1920000에서 The DAO와 그 자식 DAO의 이더를 출금 컨트랙트로 옮깁니다([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)). 보유자는 YES 또는 NO 주소로 0 ETH 트랜잭션을 보내 투표했고, 보낸 주소에 있는 모든 이더가 표로 계산되었습니다([Carbonvote](http://www.carbonvote.com/)).

블록 1894000은 2016-07-16 06:20 UTC에 채굴되었습니다([Blockscout](https://etc.blockscout.com/block/1894000)). Carbonvote 결과는 찬성 3,964,371 ETH, 반대 577,899 ETH였습니다([Carbonvote](http://www.carbonvote.com/)). Wikipedia는 투표율이 공급량 82,054,716 ETH의 5.5%였고, 찬성이 87%였으며, 찬성표의 4분의 1이 단 하나의 주소에서 나왔다고 적고 있습니다([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). 그날 16:31 UTC에 릴리스된 Geth 1.4.10은 선택을 설정하지 않은 경우 "다수결 투표에 따라 포크 지원을 기본값으로" 삼았습니다([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)). 17:03 UTC에는 Parity 1.2.2가 하드 포크를 "기본으로 활성화"한 채 뒤따랐습니다([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2)).

ETC 프로젝트의 창립 글은 이를 "교묘하게 숨겨진 포크 찬성" 투표라고 부르며, 결과를 보유자의 19%가 반대한 것으로 해석했습니다([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)). 포크는 나흘 뒤 [[dao-fork]]로 실행되었습니다.
