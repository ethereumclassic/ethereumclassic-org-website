---
title: 리플레이 공격이 거래소를 덮치다
summary: 2016-07-20의 DAO 포크 이후 한 체인용으로 서명한 트랜잭션이 다른 체인에서 재실행되었고, Yunbi는 40,000 ETC를 잃었다고 밝혔습니다.
aliases: [리플레이 공격]
caption: 한 체인의 출금이 다른 체인에 복제됨.
translation: machine
---

2016-07-20의 [[dao-fork]] 이후 두 체인은 같은 클라이언트로 돌아갔기 때문에, 한쪽에 전파한 트랜잭션이 다른 쪽에도 포함될 수 있었습니다([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). 2016-07-29에 CoinDesk는 트레이더들이 공개된 절차로 [[coinbase]]를 이용해 "공짜" ETC를 얻고 있다고 보도했습니다. Yunbi는 리플레이 취약점으로 40,000 ETC를 잃었으며 손실을 자체 부담하겠다고 밝혔습니다. BTC-e는 사용자들이 자금을 [[poloniex]]로 옮기면서 자사의 ETC 보유분이 바닥났다며, "현재 상황에서 ethereum classic은 사기"라고 선언했습니다. Poloniex와 [[kraken]]은 사용자가 두 체인에 동시에 보내지 않도록 새 주소를 생성했습니다([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)).

Ethereum의 Go 클라이언트를 작업한 Zsolt Felföldi는 CoinDesk에 "이 두 네트워크를 분리하는 것은 애초에 계획된 적이 없다"고 말했습니다. [[arvicco]]는 포크한 쪽이 "깔끔한 분리를 시행할 책임이 있으며" "여전히 합의를 따르는 쪽에 부담을 떠넘겨서는" 안 된다고 했습니다([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)). [[bittrex]]의 CEO Bill Shihara는 "일부 거래소는 리플레이 공격 때문에 사용자의 토큰을 잃었다"고 말했습니다([CoinIdol](https://coinidol.com/ethereum-classic-war-at-the-cryptocurrency-exchanges/)). Bitcoinist가 2016-08-11에 보도한 Reddit AMA에서 Coinbase 보안 팀의 Rob-coinbase는 "약 4만 달러 상당의 ETC가 우리를 상대로 리플레이 공격을 당했다"며 해당 금액은 이후 고객을 위해 전액 회수되었다고 썼습니다([Bitcoinist](https://bitcoinist.com/brian-armstrong-coinbase-ethereum/)).

ETC는 2017-01-13에 [[die-hard]] 업그레이드에서 트랜잭션 리플레이를 해결하도록 업데이트되었습니다([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)).
