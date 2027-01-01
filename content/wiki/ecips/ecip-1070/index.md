---
title: ProgPoW, a Programmatic Proof-of-Work, for Ethereum Classic
summary: A rejected 2019 proposal to replace Ethash on ETC with ProgPoW, a GPU-tuned proof-of-work from Ethereum's EIP-1057.
aliases: [ECIP-1070]
status: draft
number: 1070
ecipStatus: Rejected
ecipType: Standards Track
ecipCategory: Core
created: 2019-11-06
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1070
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1070, title: "ECIP-1070 ProgPoW, a Programmatic Proof-of-Work, for Ethereum Classic"}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/172, title: ECIP-1070 discussion}
  - {url: https://eips.ethereum.org/EIPS/eip-1057, title: EIP-1057 ProgPoW}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1076, title: ECIP-1076 Mining algorithm signaling}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1099, title: ECIP-1099 Calibrate Epoch Duration}
seeAlso: [ecip-1049, ecip-1099, thanos]
---

## What It Proposed

ECIP-1070 was submitted by [[yaz-khoury]] on 2019-11-06 as an ETC version of EIP-1057, written by the IfDefElse team. ProgPoW changes Ethash to use most parts of a commodity GPU, with a random sequence of math that changes every few minutes, a larger mix state and larger DRAM reads. Its authors estimated that an ASIC would gain about 1.1 to 1.2 times in efficiency, against about 2 times for Ethash.

## Outcome

The ECIP was marked Rejected on 2019-11-21. ECIP-1076 later listed it with [[ecip-1043]] and [[ecip-1049]] as mining algorithm options. ETC kept the Ethash family and changed its DAG schedule with [[ecip-1099]], which activated as [[thanos]] on 2020-11-28.
