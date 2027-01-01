---
title: Netc Announced
summary: On 2026-03-06 Community Call 47 presented Netc, Diego LL's plugin that runs Ethereum Classic and Mordor on the Nethermind client.
aliases: [Nethermind ETC Plugin Announced]
status: draft
kind: development
chain: etc
date: 2026-03-06
caption: A plugin that runs ETC on Nethermind.
sources:
  - {url: https://github.com/ethereumclassic/community-calls/blob/main/calls/20260306_047.md, title: "Community Call 47: 1121 Testing & Coordination", date: 2026-03-06}
  - {url: https://github.com/nethermindEtc/nethermind-etc-plugin, title: nethermindEtc/nethermind-etc-plugin}
  - {url: https://github.com/ethereumclassic/community-calls/blob/main/calls/20261228_065.md, title: "Community Call 65", date: 2026-12-28}
seeAlso: [nethermind-etc-plugin, diego-ll, nethermind, community-call-47, besu-drops-etc]
---

Netc is the short name of the [[nethermind-etc-plugin|Nethermind ETC Plugin]], which teaches the [[nethermind]] client the rules of Ethereum Classic and [[mordor]]. [[diego-ll]] could not join [[community-call-47]] on 2026-03-06 and sent an update for the agenda, which introduced the plugin.

> Fully functional plugin supporting ETC Mainnet and Mordor, with Ethash PoW, ECIP-1017 rewards, local/remote mining, and MESS artificial finality.

The update put it beside a plugin for Besu as part of a [multi-client strategy](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260306_047.md). Both keep the ETC rules outside the client's own code, so ETC can follow new versions of each client with less work. The day before, Besu had released 26.2.0 without its built-in ETC support ([[besu-drops-etc]]).

The name Netc came later. The agenda of [Community Call 65](https://github.com/ethereumclassic/community-calls/blob/main/calls/20261228_065.md) uses it for the plugin on the Wasp devnet.
