---
title: 校准周期长度
summary: Etchash。将 Ethash 的周期长度加倍至 60,000 个区块以减缓 DAG 增长，在区块 11,700,000 的 Thanos 分叉中启用。
translation: machine
---

Luke Williams（iquidus）于 2020-09-10 撰写了 ECIP-1099，以取代 [[ecip-1043]]。Ethash 每 30,000 个区块扩大一次 DAG，到 2020 年末 DAG 已接近 4 GB，很快会把 4 GB 显卡挤出网络。ECIP-1099 将周期长度加倍至 60,000 个区块，同时保留原有的种子生成节奏，从而缩小 DAG 体积并将其增长速度减半。修改后的算法称为 Etchash。

它于 2020-11-28 在区块 11,700,000（周期 390）的 [[thanos]] 硬分叉中启用，在 Mordor 上则为区块 2,520,000。权威证明测试网 Kotti 无需改动。Core-Geth 和 Hyperledger Besu 实现了它，ETC Labs 的 go-etchash 库和 open-etc-pool 为挖矿提供了支持。该 ECIP 状态为 Final。
