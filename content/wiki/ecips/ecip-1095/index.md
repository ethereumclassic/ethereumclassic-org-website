---
title: Change the ETC Proof of Work Algorithm to Sha-3-256
summary: A rejected 2020 proposal to replace Ethash with standard SHA-3-256 as ETC's proof of work, an alternative to the Keccak-256 plan in ECIP-1049.
aliases: [ECIP-1095]
status: stub
number: 1095
ecipStatus: Rejected
ecipType: Standards Track
ecipCategory: Core
created: 2020-08-20
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1095
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1095
  - https://github.com/ethereumclassic/ECIPs/issues/342
  - {url: https://ethereumclassic.org/blog/2020-09-11-core-devs-call-ecip-1043-1049-1099-qa, title: "Core Devs Call 13: ECIP-1043 and ECIP-1049", date: 2020-09-11}
seeAlso: [ecip-1049, ecip-1093, ecip-1099]
---

[[stevan-lohja]] opened ECIP-1095 on 2020-08-20. It proposed dropping Ethash and its DAG and mining ETC with NIST-standard SHA-3-256. That differs from the Keccak-256 used in [[ecip-1049]] only in padding, so most of the arguments carried over. The text argued that ETC would become the largest chain on its own algorithm, instead of a minority of Ethash hashrate.

It was discussed in Last Call at the 2020-09-11 core devs call together with ECIP-1049. The ECIP's status is Rejected, and ETC kept an Ethash family algorithm, moving to Etchash with [[ecip-1099]].
