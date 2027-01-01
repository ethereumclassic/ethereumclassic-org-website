---
title: Replay-атаки бьют по биржам
summary: С форка The DAO 2016-07-20 транзакции, подписанные для одной цепи, повторялись в другой, и Yunbi сообщила о потере 40,000 ETC.
aliases: [Replay-атаки]
caption: Выводы средств в одной цепи копируются в другую.
translation: machine
---

После форка 2016-07-20 ([[dao-fork]]) обе цепи работали на одних и тех же клиентах, поэтому транзакция, разосланная в одной, могла быть включена и в другую ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). 2016-07-29 CoinDesk сообщил, что трейдеры используют [[coinbase]], чтобы получать «бесплатные» ETC по общедоступной инструкции. Yunbi заявила, что из-за уязвимости повторного воспроизведения потеряла 40,000 ETC и возьмёт убыток на себя. BTC-e сообщила, что её запасы ETC опустели, когда пользователи переводили средства на [[poloniex]], и объявила, что «ethereum classic в нынешних обстоятельствах это скам». Poloniex и [[kraken]] сгенерировали новые адреса, чтобы пользователи не отправляли средства в обеих цепях ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)).

Zsolt Felföldi, работавший над Go-клиентом Ethereum, сказал CoinDesk, что «разделять эти две сети на самом деле никогда не планировалось». [[arvicco]] сказал, что те, кто сделал форк, «обязаны провести чистое разделение» и не должны «перекладывать это бремя на тех, кто всё ещё в консенсусе» ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)). Генеральный директор [[bittrex]] Bill Shihara сказал, что «некоторые биржи потеряли токены своих пользователей из-за атаки повторного воспроизведения» ([CoinIdol](https://coinidol.com/ethereum-classic-war-at-the-cryptocurrency-exchanges/)). На AMA в Reddit, о котором Bitcoinist сообщил 2016-08-11, Rob-coinbase из команды безопасности Coinbase написал, что «против нас провели replay-атаку на ETC примерно на $40k USD», и эти средства затем были полностью возвращены клиентам ([Bitcoinist](https://bitcoinist.com/brian-armstrong-coinbase-ethereum/)).

Проблему повторного воспроизведения транзакций в ETC устранили 2017-01-13 ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)) обновлением [[die-hard]].
