---
title: Olympia
summary: A proposed ETC upgrade, in draft ECIPs since 2025-07-04, adding EIP-1559 with the base fee paid to a treasury. No activation block is set.
status: draft
chain: etc
ecips: [ecip-1111, ecip-1112, ecip-1113, ecip-1114, ecip-1121]
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1111, title: "ECIP-1111: Base Fee Market and Redirection"}
  - {url: https://ethereumclassic.org/blog/2025-07-04-olympia-upgrade-draft-review/, title: "Olympia Upgrade: ECIPs 1111-1114 Open for Community Review", date: 2025-07-04}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1121, title: "ECIP-1121: Execution Client Specification Alignment (Olympia Hardfork)"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1116, title: "ECIP-1116: Base Fee Miner Distribution"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1120, title: "ECIP-1120: Basefee Market with Miner Rewards"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/530, title: "Olympia Upgrade, ECIP-1111, ECIP-1112, ECIP-1121 Implementation and Mordor Testnet"}
seeAlso: [ecip-1116, ecip-1120, london, mystique]
---

Chris Mercer published draft ECIPs 1111 to 1114 for review under the Olympia name on 2025-07-04. [[ecip-1111]], by Cody Burns and Chris Mercer, activates EIP-1559 and EIP-3198 and credits the base fee to a fixed address set in chain configuration, where Ethereum burns it. [[ecip-1112]] defines that treasury, [[ecip-1113]] a governance framework for it and [[ecip-1114]] a funding proposal process. [[ecip-1121]], created 2025-12-14, lists the Dencun, Pectra and Fusaka execution-layer EIPs that ETC clients would adopt with Olympia and excludes blob and proof-of-stake EIPs.

Other drafts would change parts of the plan. [[ecip-1116]] pays 95% of the base fee to the block producer and 5% to the treasury. [[ecip-1120]] proposes a separate EIP-1559 design with miner rewards. All of these ECIPs were in Draft status on 2026-12-31, and ECIP-1111 lists the Mordor and mainnet activation blocks as TBD. A June 2026 update to the [implementation discussion](https://github.com/orgs/ethereumclassic/discussions/530) set a target of mainnet activation before 2027, which was not met.
