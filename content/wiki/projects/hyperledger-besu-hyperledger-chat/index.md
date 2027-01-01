---
title: Hyperledger Besu (Hyperledger Chat)
summary: The old Hyperledger chat server that once hosted Besu development talk. It now points to Discord, and Besu dropped ETC support in release 26.2.0.
status: stub
categories: [channel]
links:
  - {kind: homepage, url: https://chat.hyperledger.org/}
  - {kind: discord, url: https://discord.com/invite/hyperledger, label: Hyperledger Discord}
lifecycle:
  status: retired
  note: "The chat server closed in favour of Discord, and Besu dropped Ethereum Classic in 26.2.0"
channel:
  kinds: [development-chat]
sources:
  - {url: https://chat.hyperledger.org/, title: Hyperledger Chat}
  - {url: https://github.com/hyperledger/besu/blob/main/CHANGELOG.md, title: Besu changelog}
  - {url: https://github.com/hyperledger/besu/pull/9437, title: Deprecate ETC Classic and Mordor network support}
  - {url: https://github.com/hyperledger/besu/pull/9671, title: Remove ETC Classic support}
  - {url: https://chat.hyperledger.org/, title: Hyperledger Chat, date: 2026-12-31}
---

The old ethereumclassic.org channels page listed chat.hyperledger.org as the place to reach Besu developers. On 2026-10-28 that page only said that Hyperledger has moved to Discord ([Hyperledger Chat](https://chat.hyperledger.org/)). Besu deprecated its Ethereum Classic and Mordor network support in 25.12.0 ([#9437](https://github.com/hyperledger/besu/pull/9437)) and removed it in 26.2.0, along with all ETC hard forks including Spiral ([#9671](https://github.com/hyperledger/besu/pull/9671), [changelog](https://github.com/hyperledger/besu/blob/main/CHANGELOG.md)). Current Besu releases cannot run an ETC node.
