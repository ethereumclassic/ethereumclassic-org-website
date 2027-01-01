---
title: Checkpointing based 51% attack resistance
summary: IOHK's withdrawn 2020 proposal for a federation of nodes that signs checkpoints so a hashrate majority cannot revert ETC history behind them.
aliases: [ECIP-1097]
status: draft
number: 1097
ecipStatus: Withdrawn
ecipType: Standards Track
ecipCategory: Core
created: 2020-08-26
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1097
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1097
  - https://github.com/input-output-hk/ECIPs/issues/1
  - https://github.com/input-output-hk/checkpointing_code_plus_ecip
  - {url: https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions, title: "Core Devs Call: 51% Attack Solutions", date: 2020-09-25}
seeAlso: [iohk-mantis, ecip-1098, attack-2020-08-a, ecip-1100]
---

IOHK researchers and engineers filed ECIP-1097 on 2020-08-26, citing the two attacks of August 2020. A set of checkpointing nodes running Ouroboros BFT would sign a block once a chain extended the last checkpoint by `k` blocks. Clients would only accept chains that contain the latest checkpoint and apply the longest chain rule after that.

The text described the federation as temporary, to be switched off once hashrate made attacks unprofitable. IOHK published detailed specifications and a reference implementation on GitHub. At the 2020-09-25 core devs call it was noted that the scheme needs a fork and a choice of trusted committee members. It was withdrawn, and ETC adopted [[ecip-1100]] (MESS) instead.
