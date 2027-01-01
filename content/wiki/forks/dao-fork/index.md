---
title: DAO Fork
summary: At block 1,920,000 on 2016-07-20 Ethereum moved The DAO's ether into a refund contract. ETC is the chain that kept running without that state change.
aliases: [The Split]
keywords: [the dao, dao hard fork, chain split]
status: draft
chain: etc
block: 1920000
date: 2016-07-20
symbol: composite
caption: Ethereum rewrites state to refund The DAO. ETC refuses.
sources:
  - https://blog.ethereum.org/2016/07/20/hard-fork-completed
  - {url: https://ethereum.org/history#dao-fork, title: "ethereum.org history, DAO fork"}
  - {url: https://etc.blockscout.com/block/1920000, title: "ETC block 1,920,000, mined 2016-07-20 13:20 UTC", date: 2016-07-20}
seeAlso: [dao-hack, etc-trading, code-is-law]
---

Not a fork on this chain. After the [[dao-hack]] in June 2016, Ethereum shipped a hard fork that made an irregular state change at block 1,920,000 on 2016-07-20. It moved the balances of The DAO and its child DAOs, about 12 million ETH, into a WithdrawDAO contract at `0xbf4ed7b27f1d666546e30d74d50d173d20bca754`, where DAO token holders could reclaim 1 ETH per 100 DAO tokens.

Clients that followed the fork switched to the new state. The Ethereum Foundation post announcing the fork told users who wanted to stay on the original chain to run with the `--oppose-dao-fork` flag and warned of transaction replay between the two chains. The miners and users who kept the unchanged ledger became Ethereum Classic. Block 1,920,000 on ETC is an ordinary block, and ETC began trading on Poloniex four days later ([[etc-trading]]).
