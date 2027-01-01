---
title: VeriBlock Proof-of-Proof 51%-Attack Prevention
summary: A withdrawn 2020 proposal to add VeriBlock Proof-of-Proof, which publishes ETC block headers to Bitcoin to make deep reorgs detectable.
aliases: [ECIP-1094]
status: stub
number: 1094
ecipStatus: Withdrawn
ecipType: Standards Track
ecipCategory: Core
created: 2020-08-19
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1094
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1094
  - https://github.com/ethereumclassic/ECIPs/issues/360
  - {url: https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions, title: "Core Devs Call: 51% Attack Solutions", date: 2020-09-25}
seeAlso: [attack-2020-08-a, ecip-1096, ecip-1097, ecip-1100]
---

Max Sanchez of VeriBlock filed ECIP-1094 on 2020-08-19, after the August 2020 51% attacks. Proof-of-Proof adds a second kind of miner that is paid to publish ETC block headers into Bitcoin transactions. Nodes would then use those Bitcoin publications to reject a long private chain, and a "Bitcoin finality indicator" would report how many Bitcoin confirmations an ETC block had.

It was one of four attack responses on the agenda of the 2020-09-25 core devs call, alongside [[ecip-1092]], [[ecip-1096]] and [[ecip-1097]]. The proposal was withdrawn, and ETC adopted [[ecip-1100]] (MESS) as a client-side measure.
