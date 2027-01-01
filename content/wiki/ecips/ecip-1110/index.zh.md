---
title: 停用 MESS（改进的指数主观评分）
summary: 在 Ethereum 转向权益证明之后，于区块 19,250,000（即 Spiral 分叉区块）默认关闭 Core-Geth 中的 MESS（ECBP-1100）。
translation: machine
---

[[meowsbits]] 于 2023-09-17 撰写了 ECIP-1110。MESS（[[ecip-1100]]）是 2020 年加入的临时防护，用于抵御深度链重组，当时 Ethereum 规模大得多的 Ethash 算力可以被调来攻击 ETC。该 ECIP 认为，Ethereum 于 2022 年 9 月转向权益证明后，ETC 占剩余兼容算力的约 85%，保留一条主观的链选择规则，其代价超过了它所覆盖的风险。

MESS 在主网区块 19,250,000 与 [[spiral]] 一同默认停用，在 Mordor 上则为区块 10,400,000。[[core-geth]] v1.12.17 带有这一改动以及一个覆盖参数 `--override.ecbp1100-deactivate`。Core-Geth 是唯一实现了 MESS 的客户端，因此其他客户端无需改动。ECIP-1100 被标记为已由本 ECIP 取代（Replaced），本 ECIP 状态为 Active。
