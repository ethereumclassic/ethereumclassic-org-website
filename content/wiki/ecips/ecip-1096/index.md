---
title: 51% Attack protection system based on Bitcoin Merged Mining
summary: A withdrawn 2020 proposal to checkpoint ETC blocks into Bitcoin through RSK merged mining so nodes can spot privately mined chains.
aliases: [ECIP-1096]
status: stub
number: 1096
ecipStatus: Withdrawn
ecipType: Standards Track
ecipCategory: Core
created: 2020-08-22
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1096
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1096
  - https://github.com/ethereumclassic/ECIPs/issues/343
  - {url: https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions, title: "Core Devs Call: 51% Attack Solutions", date: 2020-09-25}
seeAlso: [sergio-lerner, attack-2020-08-a, ecip-1094, ecip-1097, ecip-1100]
---

Sergio Lerner and Martin Medina of RSK filed ECIP-1096 on 2020-08-22, after the two successful 51% attacks on ETC that month. ETC users would buy "visibility proofs" through a contract on RSK, and Bitcoin miners using RSK's Universal Merged Mining would publish the ETC checkpoint in their coinbase, about once every 20 minutes.

Nodes would score each chain by how much of it had been made public on Bitcoin in time and raise an alarm when the 1,000-block average fell below a threshold such as 70%. It was discussed at the 2020-09-25 core devs call and later withdrawn.
