---
title: Ethereum Classic Funding Proposal Process
summary: Defines Ethereum Classic Funding Proposals (ECFPs), the permissionless process for requesting, voting on and paying out funds from the Olympia Treasury.
aliases: [ECIP-1114, ECBP-1114]
status: draft
number: 1114
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: ECBP
created: 2025-07-04
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1114
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1114, title: "ECIP-1114: Ethereum Classic Funding Proposal Process"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/530, title: Olympia ECIPs discussion}
  - {url: https://ethereumclassic.org/blog/2025-07-04-olympia-upgrade-draft-review, title: "Olympia Upgrade: ECIPs 1111-1114 Open for Community Review", date: 2025-07-04}
seeAlso: [olympia, ecip-1112, ecip-1113]
---

[[cody-burns]] and [[chris-mercer]] created ECIP-1114 on 2025-07-04. Anyone can submit an ECFP, which carries an identifier, a recipient, an amount and metadata. A proposal moves from submission through an Olympia DAO vote under [[ecip-1113]] to timelocked execution.

Each payout is bound to a hash of its off-chain metadata, and the treasury sees only opaque target, value and calldata payloads. Against spam the ECIP sets participation thresholds, submission cooldowns and draft review periods. It also describes an optional Ethereum Classic DAO LLC, registered in Wyoming, to handle fiat payments while holding no authority over the treasury.

ECIP-1114 adds no consensus logic and is a Draft.
