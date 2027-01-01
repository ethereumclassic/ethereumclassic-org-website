---
title: Glamsterdam
summary: Ethereum's next upgrade, scheduled for mainnet on 2027-01-26. It brings enshrined proposer-builder separation and block-level access lists.
status: stub
chain: eth
planned: 1
caption: Scheduled for 2027-01-26, with block building moved into the protocol.
sources:
  - https://blog.ethereum.org/2026/10/16/glamsterdam-hoodi-announcement
  - https://blog.ethereum.org/2026/10/22/glamsterdam-hoodi-delay
  - https://blog.ethereum.org/en/2026/12/01/glamsterdam-hoodi-reschedule
  - {url: https://blog.ethereum.org/en/2026/12/29/cl-upgrade-jan727, title: "Consensus Layer upgrade for January 7, 2027", date: 2026-12-29}
  - https://eips.ethereum.org/EIPS/eip-7773
  - {url: https://ethereum.org/history, title: "ethereum.org history, Glamsterdam"}
seeAlso: [hegota]
---

Glamsterdam combines the Amsterdam execution layer upgrade with the Gloas consensus layer upgrade. EIP-7773 tracks it. Its two headline changes are enshrined proposer-builder separation (EIP-7732) and block-level access lists (EIP-7928), and the scheduled list also includes gas repricings such as EIP-8037.

It activated on Sepolia on 2026-10-06 at 13:53 UTC. The Hoodi activation planned for 2026-10-26 was postponed on 2026-10-22 so developers could study how EIP-8037 interacts with deployed contracts, then set again for 2026-12-15 at 19:12 UTC with no change to the protocol. On 2026-12-29 the Ethereum Foundation gave the mainnet date as 2027-01-26.

On Ethereum Classic, the Draft [[ecip-1133|ECIP-1133]] would bring eight of its execution layer EIPs across with [[stinger]], because frame transactions depend on them.
