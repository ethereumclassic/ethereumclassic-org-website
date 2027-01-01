---
title: Sovereignty Vault
summary: Defines the Sovereignty Vault, the permanent address that would receive ETC's base-fee revenue under ECIP-1111, deployed as a stock OpenZeppelin upgradeable proxy.
aliases: [ECIP-1112]
status: draft
number: 1112
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2025-07-04
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1112
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1112, title: "ECIP-1112: Sovereignty Vault"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/530, title: Olympia ECIPs discussion}
  - {url: https://ethereumclassic.org/blog/2025-07-04-olympia-upgrade-draft-review, title: "Olympia Upgrade: ECIPs 1111-1114 Open for Community Review", date: 2025-07-04}
seeAlso: [olympia, ecip-1111, ecip-1113]
---

[[cody-burns]] and [[chris-mercer]] created ECIP-1112 on 2025-07-04. The 2025-07-04 announcement listed it as "Olympia Treasury Contract", and the current text names it the Sovereignty Vault.

The address is fixed in client chain configuration by the fork that activates [[ecip-1111]], while the logic behind it stays upgradeable. The ECIP requires an unmodified OpenZeppelin `TransparentUpgradeableProxy` whose upgrade authority is set at construction and cannot be moved. Every implementation has to take spendable value from the account's own balance, because the consensus-layer credit runs no contract code and would never update an internal counter.

The contract has to be deployed and inspectable, with its address, verified source and role table published, before an activation block is scheduled. ECIP-1112 adds no consensus rules of its own. Governance of the balance is left to other ECIPs, such as [[ecip-1113]] and [[ecip-1114]]. It is a Draft.
