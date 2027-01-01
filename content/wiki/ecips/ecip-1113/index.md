---
title: Olympia DAO Governance Framework
summary: A draft governance framework for Olympia DAO, a Governor, voting module and timelock that would be the only path to spend from the Olympia Treasury.
aliases: [ECIP-1113, ECBP-1113]
status: draft
number: 1113
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: ECBP
created: 2025-07-04
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1113
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1113, title: "ECIP-1113: Olympia DAO Governance Framework"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/530, title: Olympia ECIPs discussion}
  - {url: https://ethereumclassic.org/blog/2025-07-04-olympia-upgrade-draft-review, title: "Olympia Upgrade: ECIPs 1111-1114 Open for Community Review", date: 2025-07-04}
seeAlso: [olympia, ecip-1112, ecip-1114]
---

[[cody-burns]] and [[chris-mercer]] created ECIP-1113 on 2025-07-04. It specifies a modular Governor, a voting module, a timelock and an executor, modelled on the OpenZeppelin Governor and Timelock contracts. Together they form the only caller allowed to use the treasury's withdrawal interface from [[ecip-1112]].

Olympia DAO launches without a governance token. Changes to the voting model, parameters or modules go through Olympia Improvement Proposals (OIPs), a process this ECIP defines. It also describes optional emergency-pause and execution-guard modules, and child-DAO pipelines for delegated areas of spending.

Funding requests follow [[ecip-1114]]. The ECIP sits at the application layer, needs no consensus change of its own, and is a Draft.
