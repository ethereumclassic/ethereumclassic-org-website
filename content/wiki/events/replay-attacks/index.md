---
title: Replay Attacks Hit Exchanges
summary: From the DAO fork on 2016-07-20, transactions signed for one chain were replayed on the other, and Yunbi reported losing 40,000 ETC.
aliases: [Replay Attacks]
status: draft
kind: incident
date: 2016-07-20
caption: Withdrawals on one chain are copied onto the other.
sources:
  - {url: https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide, title: Rise of Replay Attacks Intensifies Ethereum Divide, date: 2016-07-29}
  - {url: https://coinidol.com/ethereum-classic-war-at-the-cryptocurrency-exchanges/, title: Ethereum Classic Brings War To The Cryptocurrency Exchanges, date: 2016-07-29}
  - {url: https://bitcoinist.com/brian-armstrong-coinbase-ethereum/, title: "Brian Armstrong AMA: 'ETC Was Replay Attacked on Coinbase'", date: 2016-08-11}
  - {url: https://en.wikipedia.org/wiki/Ethereum_Classic, title: Ethereum Classic (Wikipedia)}
seeAlso: [dao-fork, die-hard, etc-trading, coinbase, poloniex, kraken]
---

After the [[dao-fork]] on 2016-07-20 both chains ran on the same clients, so a transaction broadcast on one could be included on the other ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). On 2016-07-29 CoinDesk reported traders using [[coinbase]] to get "free" ETC by public steps. Yunbi said it had lost 40,000 ETC to the replay vulnerability and would absorb the loss. BTC-e said its ETC holdings were emptied as users moved funds to [[poloniex]], and declared that "ethereum classic in the current circumstances is a scam". Poloniex and [[kraken]] generated new addresses so users would not send on both chains ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)).

Zsolt Felföldi, who worked on the Go client of Ethereum, told CoinDesk that "Separating these two networks was never really planned." [[arvicco]] said those who forked "are liable to institute a clean split" and should not "push the burden to the ones still in consensus" ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)). [[bittrex]] CEO Bill Shihara said "some exchanges lost their user's tokens due to the replay attack" ([CoinIdol](https://coinidol.com/ethereum-classic-war-at-the-cryptocurrency-exchanges/)). In a Reddit AMA that Bitcoinist reported on 2016-08-11, Rob-coinbase of the Coinbase security team wrote that "approx $40k USD of ETC was replay attacked against us", since fully recovered for customers ([Bitcoinist](https://bitcoinist.com/brian-armstrong-coinbase-ethereum/)).

ETC was updated to resolve transaction replay on 2017-01-13 ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)), in the [[die-hard]] upgrade.
