---
title: 引导节点遭攻击，Core-Geth 紧急发布补丁
summary: 2026-03-18，Core-Geth v1.12.21（Aegis）作为紧急补丁发布，以应对一次通过畸形 ECIES 握手使 ETC 引导节点反复崩溃的攻击。
caption: Core-Geth v1.12.21 修补引导节点的崩溃循环攻击。
translation: machine
---

名为 Aegis 的 [[core-geth]] v1.12.21 于 2026-03-18 23:26 UTC 发布，是“应对针对 Ethereum Classic 引导节点的现行攻击的紧急补丁”。恶意 P2P 流量利用了 ECIES 握手路径中缺失的输入校验，“导致节点重启后反复崩溃”。该版本从上游 go-ethereum 挑选合入了三项修复：更正后的最小密文长度、检查远端公钥是否位于预期曲线上，以及对 RLPx 握手消息设 2 KB 上限。它不包含任何共识变更（[Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)）。

上一个版本 v1.12.20 发布于 2024-06-10（[Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)）。go-ethereum 已于 2026-01-13 就该崩溃问题（CVE-2026-22862）、于 2026-02-18 就无效曲线缺陷（CVE-2026-26315）发布安全公告（[GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h)、[GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)）。

ethereumclassic.com 的安全审计页面称，该版本线“已有 21 个月未做安全维护”，etclabscore 维护者在攻击被上报约五小时后，利用 ETC 核心开发者私下披露的修复发布了 v1.12.21，但仍有四个已知 CVE 未修复。随后，v1.12.22 于 2026-03-28 发布，ethereumclassic/core-geth 的 v1.13.0 则于 2026-09-14 发布（[Core-Geth security audits](https://ethereumclassic.com/build/clients/core-geth-security-audit)）。
