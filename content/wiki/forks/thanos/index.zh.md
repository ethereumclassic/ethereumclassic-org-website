---
summary: ETC 于 2020 年进行的升级，将挖矿算法切换到 Etchash，把 epoch 长度加倍以减缓 DAG 增长，使 4 GB 显卡能够继续挖矿。
caption: "Etchash 减缓 DAG 增长，让 4 GB 显卡继续挖矿。"
translation: machine
---

Thanos 在区块 11,700,000 启用，该区块挖出于 2020-11-28 19:48 UTC，处于第 390 个 epoch。[[ecip-1099]] 将 Ethash 的 epoch 长度从 30,000 个区块加倍到 60,000 个区块，使分叉时的 epoch 编号减半。DAG 大小随 epoch 变化，因此 DAG 在启用时缩小，此后以原先一半的速度增长。种子哈希仍使用 30,000 个区块的 epoch。修改后的算法称为 Etchash。该 ECIP 估计，4 GB 显存的 GPU 可以再继续挖 ETC 三年以上。Mordor 在区块 2,520,000 启用了它。

公告：[Thanos Hard Fork Upgrade](/blog/2020-11-27-thanos-hard-fork-upgrade/)。
