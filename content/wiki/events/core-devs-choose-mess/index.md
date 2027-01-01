---
title: Core Devs Call 14 Sends MESS to Testing
summary: On 2020-09-25 Core Devs Call 14 moved ECBP-1100 (MESS) to active with a Mordor test block, while PirlGuard and VeriBlock were skipped and Bitcoin merged mining and checkpointing were discussed.
aliases: [Core Devs Call 14]
status: draft
kind: governance
chain: etc
date: 2020-09-25
time: 16:00
caption: MESS goes to Mordor after weeks of attack-defence calls.
sources:
  - {url: https://github.com/ethereumclassic/ECIPs/issues/362, title: "ETC Core Devs Call 13 & 14", date: 2020-09-03}
  - {url: https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions/, title: "Core Devs Call: 51% Attack Solutions", date: 2020-09-25}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/333, title: "ETC Core Devs Call(s) 2020 Q3: Hardfork", date: 2020-08-12}
  - {url: https://ethereumclassic.org/blog/2020-08-13-core-devs-call-treasury-discussions-initial/, title: "Core Devs Call: Treasury Roadmap Initial Discussions", date: 2020-08-13}
  - {url: https://www.theblock.co/news/business/2020-08-20-etc-labs-strategy-51-pct-attacks-75437, title: ETC Labs proposes multi-stage plan for securing Ethereum Classic against 51% attacks, date: 2020-08-20}
seeAlso: [mess-on, ecip-1100, ecip-1097, ecip-1099, attack-2020-08-c]
---

After the August 2020 attacks ([[attack-2020-08-c]] among them) the core developers held a run of calls. A treasury call on 2020-08-13 had IOHK's treasury proposal on its agenda ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-08-13-core-devs-call-treasury-discussions-initial/)). Calls on 2020-08-20 and 2020-08-28 took up mining algorithm changes and other 51% proposals. On 2020-08-28 RandomX was rejected, the Keccak256 and SHA3 proposals moved to last call, and checkpointing ([[ecip-1097]]) was skipped because IOHK did not attend ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/333)). [[etc-labs]] put forward its own plan of defensive mining and a "finality arbitration system" called Permapoint ([The Block](https://www.theblock.co/news/business/2020-08-20-etc-labs-strategy-51-pct-attacks-75437)).

Call 14 met at 16:00 UTC on 2020-09-25. [[talha-cross]] posted the notes.

> ECBP 1100 was demonstrated on the "messnet" testnet, it moves to "active" with a mordor block number for testing, mainnet decision depends on testnet progress, no mainnet block number yet

PirlGuard ([[ecip-1092]]) "was skipped, nobody spoke in favor of it". VeriBlock ([[ecip-1094]]) was skipped until a presentation the next week. Bitcoin merged mining ([[ecip-1096]]) was discussed. Checkpointing "requires either a hardfork or optionally a soft fork, we would have to chose trusted parties for committee" ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions/)). [[ecip-1099]] stayed in last call with new block numbers ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/362)). MESS reached mainnet on 2020-10-11 ([[mess-on]]).
