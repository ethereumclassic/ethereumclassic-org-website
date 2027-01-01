---
title: Basefee Market with Miner Rewards
summary: An EIP-1559 fee market for ETC that pays the base fee to miners over following blocks, with no burn, no treasury and no smart contracts.
aliases: [ECIP-1120]
status: draft
number: 1120
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2025-12-04
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1120
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1120, title: "ECIP-1120: Basefee Market with Miner Rewards"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/541, title: ECIP-1120 discussion}
  - {url: https://github.com/ethereumclassic/ECIPs/pull/547, title: ECIP-1120 pull request}
  - {url: https://ecip1120.dev, title: ECIP-1120 research site}
  - {url: https://timroughgarden.org/papers/eip1559.pdf, title: Transaction Fee Mechanism Design for the Ethereum Blockchain (Roughgarden)}
  - {url: https://ethereumclassic.org/blog/2025-12-16-the-etc-fee-market-debate, title: The ETC Fee Market Debate, date: 2026-03-30}
seeAlso: [olympia, london, ecip-1111, ecip-1116]
---

[[istora-mandiri]] and [[diego-ll]] created ECIP-1120 on 2025-12-04, and it was merged into the ECIPs repo as a Draft on 2026-01-12 through [pull request 547](https://github.com/ethereumclassic/ECIPs/pull/547). It adopts the EIP-1559 base-fee market from [[london]], with opt-in Type 2 transactions and the BASEFEE opcode, while legacy transactions keep working.

Instead of burning the base fee, each block pays its miner a share of the base fees collected over a window of earlier blocks. This is a form of the smoothing Tim Roughgarden describes in his EIP-1559 analysis. Miners still receive the [[ecip-1017]] block subsidy and priority fees.

The provisional parameters are an 8,000,000 gas target, a 1 gwei starting base fee, an elasticity multiplier of 4 (a 32,000,000 gas ceiling), and a 64-block lookback with a uniform distribution. The ECIP says these values need client implementation and testing before they are final, and the research is tracked at [ecip1120.dev](https://ecip1120.dev). It is presented as an alternative to the treasury model of [[ecip-1111]].
