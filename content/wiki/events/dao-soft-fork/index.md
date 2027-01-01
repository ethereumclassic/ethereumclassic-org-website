---
title: The DAO Soft Fork Is Proposed and Dropped
summary: On 2016-06-24 Geth 1.4.8 and Parity 1.2.0 let miners vote for a soft fork freezing DAO funds, and after a denial of service flaw surfaced on 2016-06-28 the vote failed at block 1,800,000.
aliases: [DAO Wars Soft Fork]
status: draft
kind: incident
date: 2016-06-24
dateEnd: 2016-06-30
caption: Miners vote on freezing DAO funds, then drop it over a DoS flaw.
sources:
  - {url: https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma, title: "DAO Wars: Your voice on the soft-fork dilemma", date: 2016-06-24}
  - {url: https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork, title: "Security Alert - DoS Vulnerability in the Soft Fork", date: 2016-06-28}
  - {url: "https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/", title: "Ethereum's DAO Wars Soft Fork is a Potential DoS Vector", date: 2016-06-28}
  - {url: https://etc.blockscout.com/block/1800000, title: Block 1800000 on Blockscout}
  - {url: https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix, title: Ethereum launches voting on The DAO soft fork fix, date: 2016-06-25}
  - {url: https://ethereumclassic.org/knowledge/history/, title: Ethereum Classic history timeline}
seeAlso: [dao-hack, white-hat-drain, dao-fork, ethereum-foundation]
---

On 2016-06-24 Péter Szilágyi announced Geth 1.4.8, codenamed "DAO Wars", and said Parity 1.2.0 carried a similar mechanism. Miners who started Geth with `--dao-soft-fork` lowered block gas limits "towards Pi million", and the rest kept them at 4.7 million. If the deciding block 1800000 had a gas limit of 4M or less, updated clients would block DAO transactions that release funds, for all DAOs, leaving a few whitelisted accounts to return them ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). Coinfox quoted a Reddit user who said "It doesn't seem possible that this thing has been tested properly" ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

On 2016-06-28 Tjaden Hess, River Keefer and Emin Gün Sirer showed a denial of service vector. Under the fork, transactions touching a DAO "will fail execution but no gas will be charged" ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). The same day a security alert by Felix Lange told miners to run geth 1.4.7, or 1.4.8 without the flag ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). Block 1,800,000, mined 2016-06-30 16:38 UTC, has a gas limit of 4,712,388, so the fork did not activate ([Blockscout](https://etc.blockscout.com/block/1800000)).

The ethereumclassic.org timeline says miners "quickly decide NOT to use it", leaving "a controversial Hard Fork" as the remaining option ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). That became the [[dao-fork]].
