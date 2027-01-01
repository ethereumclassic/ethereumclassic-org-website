---
title: Nethermind
summary: Ethereum client and research company whose Nethermind client runs Ethereum Classic through an ETC plugin.
aliases: [NethermindEth]
status: draft
lifecycle: {status: active}
links:
  - {kind: homepage, url: https://nethermind.io/}
  - {kind: github, url: https://github.com/NethermindEth}
  - {kind: repo, url: https://github.com/nethermindEtc/nethermind-etc-plugin, label: Nethermind ETC plugin}
sameAs: [https://www.wikidata.org/wiki/Q133811217]
sources:
  - https://github.com/ethereumclassic/community-calls/blob/main/calls/20260306_047.md
  - https://github.com/ethereumclassic/community-calls/blob/main/calls/20260417_050.md
  - https://github.com/ethereumclassic/community-calls/blob/main/calls/20260515_052.md
  - https://github.com/ethereumclassic/community-calls/blob/main/calls/20260612_054.md
  - https://github.com/nethermindEtc/nethermind-etc-plugin
  - https://classix.dev/roadmap
  - https://github.com/NethermindEth
  # Logo: GitHub avatar of NethermindEth, https://avatars.githubusercontent.com/u/43478154, licence not stated.
seeAlso: [diego-ll, ecip-1120]
---

Nethermind builds the Nethermind Ethereum execution client in .NET.

In early 2026 [[diego-ll]], working with the [[etc-cooperative]], wrote a [Nethermind ETC plugin](https://github.com/nethermindEtc/nethermind-etc-plugin) that adds ETC mainnet and [[mordor]], Ethash mining, [[ecip-1017]] rewards and MESS. A full archive sync of ETC mainnet, in under two days and about 500 GB, was reported on [[community-call-50]] (2026-04-17). The latest release is v2.2.2.0 (2026-10-26).

On [[community-call-47]] (2026-03-06), Nethermind core developer Łukasz Rozmej was credited with suggesting a system contract for historic coinbase tracking in [[ecip-1120]]. The [[classix]] roadmap lists a paid partnership with Nethermind, covering ETC testing-pipeline integration and client maintenance, as planned and not started.
