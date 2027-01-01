---
title: The Aztlán Upgrade Is Abandoned
summary: On 2020-02-26 a core developers call agreed to reject Aztlán, its Phoenix fix and a testnet patch after EIP-2200 problems left both testnets broken, and to write Phoenix from scratch.
status: draft
kind: governance
chain: etc
date: 2020-02-26
time: 13:00
caption: EIP-2200 bugs sink Aztlán and Phoenix starts over.
sources:
  - {url: https://github.com/ethereumclassic/ECIPs/pull/297, title: "reject aztlan and pull phoenix", date: 2020-02-21}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/298, title: "Core Devs Call: Phoenix Upgrade from Scratch", date: 2020-02-21}
  - {url: https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/, title: "Core Devs Call: Phoenix Upgrade from Scratch", date: 2020-02-26}
  - {url: https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37, title: "EIP2200 and tigers and bears oh my", date: 2020-02-20}
seeAlso: [phoenix, ecip-1061, ecip-1078, ecip-1086, ecip-1088, core-geth-launch]
---

Aztlán ([[ecip-1061]]) brought EIP-2200 to ETC without EIP-1884 and went live on the [[mordor|Mordor]] and [[kotti|Kotti]] testnets. Then the fixes piled up. On 2020-02-20 [[meowsbits]] set out the chain of events. [[ecip-1078]] swapped EIP-2200 for EIP-1283 and EIP-1706, Greg thought EIP-2200 was implemented wrongly in go-ethereum, Multi-Geth and Parity, the clients were patched, and the fix "would break Kotti and Mordor", so [[ecip-1086]] proposed an allowance for the testnets ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)).

> So now, no one actually knows for sure what EIP2200 was actually supposed to do

On 2020-02-21 [[talha-cross]] opened a pull request to reject all three "due to security and stability concerns and to move on with writing a phoenix proposal from scratch" ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). The call met on Discord at 13:00 UTC on 2020-02-26 ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)). Its notes record "general agreement about rejecting aztlan (1061), phoenix fix (1078), and testnet fix (1086)", rough consensus on moving [[ecip-1088]] to last call, and testnets "reverting to the agharta chain" ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)). [[yaz-khoury]] merged the rejection at 15:16 UTC ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). The new [[phoenix]] fork was later set for mainnet block 10,500,839 ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)).
