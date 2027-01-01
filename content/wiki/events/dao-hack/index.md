---
title: The DAO Is Drained
summary: A reentrancy bug lets an attacker move about 3.6 million ETH out of The DAO into a child DAO.
aliases: [The DAO Hack]
keywords: [the dao, dao attack, dao hacker]
status: draft
kind: incident
date: 2016-06-17
time: 03:34
block: 1718497
caption: A reentrancy bug moves about 3.6 million ETH (and ETC) out of The DAO.
location: Online
sources:
  - https://etherscan.io/tx/0x0ec3f2488a93839524add10ea229e773f6bc891b4eb4794c3337d4495263790b
  - {url: https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability, title: "CRITICAL UPDATE Re: DAO Vulnerability", date: 2016-06-17}
  - {url: https://en.wikipedia.org/wiki/The_DAO, title: The DAO (Wikipedia)}
  - {url: https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork, title: "Security Alert: DoS Vulnerability in the Soft Fork", date: 2016-06-28}
  - {url: https://blog.ethereum.org/2016/07/20/hard-fork-completed, title: Hard Fork Completed, date: 2016-07-20}
  - {url: https://ethereumclassic.org/knowledge/history, title: Ethereum Classic history timeline}
seeAlso: [dao-fork, code-is-law, dao-crowdsale, white-hat-drain, dao-soft-fork, dao-attacker-report]
---

On 2016-06-17, starting at block 1718497, an attacker called The DAO's split function recursively from inside itself and collected ether many times over in each transaction. About 3.6 million ETH, roughly a third of the ether in The DAO, moved to a child DAO at `0x304a554a310c7e546dfe434669c62820b7d83490` ([Wikipedia](https://en.wikipedia.org/wiki/The_DAO)).

The child DAO's rules locked the funds for about 27 days. The Ethereum Foundation's same-day post proposed a soft fork to block withdrawals, "with NO ROLLBACK" ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). A denial of service flaw sank the soft fork, and the Foundation shipped a hard fork instead, the [[dao-fork]] at block 1,920,000 on 2016-07-20. The chain that did not adopt it continued as Ethereum Classic.
