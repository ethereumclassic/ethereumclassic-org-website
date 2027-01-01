---
title: Classic Ether Wallet 도메인 탈취
summary: 2017-06-29에 한 공격자가 웹 호스팅 업체 1&1을 속여 classicetherwallet.com을 넘겨받은 뒤 개인 키를 훔치는 데 사용했으며, 신고된 피해액은 ETC로 30만 달러에 가깝습니다.
aliases: [Classic Ether Wallet 해킹]
caption: 공격자가 지갑의 도메인을 빼앗아 사용자 키를 복사함.
translation: machine
---

2017-06-29 23:00 BST(22:00 UTC)쯤 누군가 독일 웹 호스팅 업체 1and1의 고객 지원에 전화해 Classic Ether Wallet의 소유자를 사칭했고, 도메인 등록에 대한 통제권을 넘겨받았습니다. 그들은 도메인이 자신들의 서버를 가리키도록 바꿨습니다([IBTimes](https://www.ibtimes.co.uk/classic-ether-wallet-has-been-hacked-do-not-use-it-send-currency-1628479)). 탈취된 사이트에서는 "사용자가 입력한 개인 키를 복사해 해커에게 보내는 코드"가 실행되었습니다([Threatpost](https://threatpost.com/classic-ether-wallet-compromised-via-social-engineering/126657/)).

2017-06-30 01:23 UTC(트윗 ID에 담긴 시각)에 @eth_classic 계정은 "*경고* 우리에게는 믿을 만한 이유가 있습니다"라며, 지갑 사이트가 "탈취되었습니다. 사용하지 마세요!!"라고 게시했습니다. 몇 시간 뒤 ETC 팀은 Cloudflare에서 이 도메인을 차단 목록에 올리게 했고, 방문자에게는 피싱 경고가 표시되었습니다([BleepingComputer](https://www.bleepingcomputer.com/news/security/classic-ether-wallet-hacked-users-report-massive-losses/)). 팀은 IBTimes에 "Classic Ether Wallet의 코드에는 아무 문제가 없었습니다. 사회공학 공격이었습니다"라고 말했습니다(IBTimes).

피해자들은 자금이 빠져나간 주소를 공유했습니다. 한 사람은 800 ETC(14,500달러), 다른 사람은 201 ETC(3,600달러)를 잃었습니다. BleepingComputer는 신고된 사례의 총액을 거의 30만 달러어치의 ETC로 집계했으며, 이 자금은 소액 트랜잭션으로 여러 계정에 옮겨졌습니다(BleepingComputer). 2017-06-29 이전에 만든 키는 그 사이트를 이용하지 않은 사용자의 경우 안전했습니다(IBTimes).
