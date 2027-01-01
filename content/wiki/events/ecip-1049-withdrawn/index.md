---
title: ECIP-1049 Keccak Proposal Withdrawn
summary: On 2022-05-20 Bob Summerwill withdrew ECIP-1049, the proposal to move ETC's proof of work from Etchash to Keccak-256, for lack of active work and clear consensus.
status: draft
kind: governance
chain: etc
date: 2022-05-20
time: 21:35
caption: The switch to Keccak-256 is withdrawn and ETC stays on Etchash.
sources:
  - {url: https://github.com/ethereumclassic/ECIPs/pull/486, title: "Withdraw ECIP-1049: \"Change the ETC Proof of Work Algorithm to Keccak256\"", date: 2022-05-20}
  - {url: https://github.com/ethereumclassic/ECIPs/pull/465, title: Rejected Status ecip-1049, date: 2022-02-20}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1049, title: "ECIP 1049: Change the ETC Proof of Work Algorithm to Keccak256"}
  - {url: https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results, title: "ETC Core Devs Call 22: Proposed Rejection of Keccak256 ECIP-1049 Call Results", date: 2022-02-23}
  - {url: https://ethereumclassic.org/blog/2022-03-18-etc-welcomes-ethash-miners, title: "Ethash Miners: Migrating to ETChash Post ETH Merge", date: 2022-03-18}
seeAlso: [ecip-1049, ecip-1099, bob-summerwill, antsankov, r0n1n, merge-hashrate]
---

[[bob-summerwill]] opened a pull request on 2022-05-20 to withdraw [[ecip-1049]], which would replace Etchash with Keccak-256. He gave three reasons, that "there has not been any active work on this for several months", that "there is not clear consensus on activation of the feature", and that "we have also missed the boat to make a transition prior to Ethereum's 'The Merge' event, and the anticipated flood of hashrate into ETC" ([PR 486](https://github.com/ethereumclassic/ECIPs/pull/486)). ECIP editor [[r0n1n]] merged it at 21:35 UTC. Two minutes later r0n1n closed [pull request 465](https://github.com/ethereumclassic/ECIPs/pull/465), which r0n1n had opened on 2022-02-20 to move the ECIP to Rejected.

[[antsankov]] and Summerwill are its authors, and it dates from 2019-01-08 ([ECIP-1049](https://ecips.ethereumclassic.org/ECIPs/ecip-1049)). At Core Devs Call 22, Tsankov stepped down as champion and Summerwill took over, with time to bring the text up to ECIP-1000. The notes of the call name "a documented lack of consensus" as "the elephant in the room" ([ethereumclassic.org](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results)). A month later a post addressed to Ethash miners said that by way of that call the network "publicly signals continued support for the ETChash mining algorithm through the foreseeable future" ([ethereumclassic.org](https://ethereumclassic.org/blog/2022-03-18-etc-welcomes-ethash-miners)).
