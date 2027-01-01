---
title: IOHK Relaunches Mantis
summary: On 2020-12-09 IOHK released Mantis v3.2.1 and a new Mantis wallet, the last of three revival releases that prototyped checkpointing and a proto-treasury for ETC.
aliases: [Mantis Revival]
status: draft
kind: development
chain: etc
date: 2020-12-09
time: 10:56
caption: IOHK's Scala client returns with checkpointing and a treasury.
sources:
  - {url: https://iohk.io/en/blog/posts/2020/12/09/the-new-mantis-bringing-security-and-stability-to-the-ethereum-classic-ecosystem-1/, title: "The new Mantis: Bringing security and stability to the Ethereum Classic ecosystem", date: 2020-12-09}
  - {url: https://github.com/input-output-hk/mantis/releases/tag/v.3.2.1, title: v3.2.1 Mantis Revival - phase 3, date: 2020-12-09}
  - {url: https://github.com/input-output-hk/mantis/releases/tag/v3.0.0, title: v3.0.0 Mantis Revival - phase 1, date: 2020-10-22}
  - {url: https://github.com/chippr-robotics/fukuii, title: chippr-robotics/fukuii}
seeAlso: [iohk-mantis, mantis-wallet-wallet, ecip-1097, ecip-1098, ecip-1098-withdrawn, fukuii]
---

[[iohk-mantis]] published v3.2.1 at 10:56 UTC on 2020-12-09, "the third of the three phase series of Mantis revival releases that will prototype version of Treasury + Check-pointing to ETC network" ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v.3.2.1)). Phase one, v3.0.0, had come out on 2020-10-22 ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v3.0.0)).

IOHK's post by Niamh Ahern listed a client, a GUI [[mantis-wallet-wallet]] for mainnet, Sagano and Mordor, a faucet and an explorer, and pointed readers to a Crowdcast launch event with "a keynote from Charles Hoskinson". It described checkpointing ([[ecip-1097]]), where "A trusted authority can choose the block on which to issue a checkpoint", and a proto-treasury ([[ecip-1098]]) ([IOHK](https://iohk.io/en/blog/posts/2020/12/09/the-new-mantis-bringing-security-and-stability-to-the-ethereum-classic-ecosystem-1/)).

> The proposal foresees to distribute 80% of existing mining rewards to miners and 20% to the proto-treasury smart contract.

ECIP-1098 was later withdrawn ([[ecip-1098-withdrawn]]). In 2025 [[chippr-robotics]] forked the code as [[fukuii]], whose README says IOHK "built Mantis as a Scala client for the Ethereum Classic network, then abandoned it" ([GitHub](https://github.com/chippr-robotics/fukuii)).
