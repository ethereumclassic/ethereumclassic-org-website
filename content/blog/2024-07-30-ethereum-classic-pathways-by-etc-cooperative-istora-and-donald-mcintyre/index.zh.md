---
title: "ETC Cooperative、Istora 和 Donald McIntyre 提出的 Ethereum Classic 发展路径"
translation: machine
---

![](./banner.png)

*本文基于作者 2024 年 3 月在 WDMS Oman 上所做的[演讲](https://www.youtube.com/live/vD7gS344qTg?t=20424s)。*

智能合约是区块链行业第二重要的发明。Satoshi Nakamoto 其实曾计划为 Bitcoin 加入智能合约。但由于设计上的技术问题，Bitcoin 无法在其高度安全的环境中支持智能合约。正因如此，Vitalik Buterin 发明了 Ethereum Classic（ETC），也就是最初的 Ethereum，让它成为一条拥有数字黄金、又可编程的 POW 区块链。因此，ETC 拥有 Bitcoin 的理念和 Ethereum 的技术，换句话说，集两者之长。

ETC 的特性组合独一无二，因为它不仅是 POW 区块链、拥有固定的货币供应计划，还能用智能合约编程。这一独特定位已经让 Ethereum Classic 成为全球最大的 POW 智能合约区块链，并在所有 POW 区块链中排名第五。这三大支柱让“Code Is Law”和“不可阻止”（Unstoppability）的理想成为现实。

Bitcoin 依靠 POW 实现的创新，是无需许可和稳健的互联网货币。ETC 的创新，是在无需许可和稳健的互联网货币之上加入可编程性，让应用变得不可阻止。借助 Ethereum Classic 内部的智能合约，去中心化应用比运行在外部系统、数据中心或云服务上的任何应用都安全得多。事实上，ETC 上的应用是世界上最安全的应用。

作为一条拥有智能合约的 POW 区块链，ETC 在行业中占据最有价值的位置，因为在 Ethereum 转向 POS 之后，ETC 成了全球最大的、属于数字黄金的 POW 可编程区块链。POS 智能合约区块链不安全，而没有智能合约的 POW 区块链用途更窄，而且安全性更低。

ETC 的供应上限固定为 210,700,000 ETC，目前已发行约 1.48 亿枚，因此还有大约 62,700,000 ETC 有待开采。按当前价格计算，这代表预计超过 14 亿美元（$1.4 billion dollars）的未来收益，其中约 50% 将在未来 10 年内支付给矿工。而且，由于 ETC 持续增长，并作为可编程数字黄金拥有出色的定位，挖矿收益很可能会高得多。

虽然人们常谈论这些项目的“路线图”，但 ETC 其实没有路线图。正如 ETC 社区的重要成员 Istora Mandiri 在 ETC 社区网站上的[一篇文章](/blog/2023-04-08-roadmaps-and-pathways/)中所解释的，在真正去中心化的区块链中不可能有路线图。技术路线图是由领导层、公司或基金会强加的。Bitcoin 或 Ethereum Classic 这样的去中心化区块链没有总裁、领导者、管理员或经理。一切都通过改进提案流程进行，在 ETC 中就是“Ethereum Classic 改进提案（ECIP）流程”。ETC 拥有的是一条发展路径，它在生态系统的激烈讨论中，通过 ECIP 流程边走边开辟出来。

话虽如此，针对 ETC 区块链的技术升级，目前有几份并行的提案。例如，下面是 ETC Cooperative 为 2024 年提出的发展路径：

1. 提升客户端的稳定性和功能：

- 全面维护和增强 Core-Geth 客户端
- 在跨客户端测试中提供更深入的支持和改进（Core Geth、Erigon、Core Geth Light 和 Hyperledger Besu）

2. 推进网络观测与分析（检查网络健康状况）：

- 用于观测和分析的节点基础设施
- 升级链和网络监控以及事件响应系统
- 升级网络分析工具
- 统一的基础设施管理（目前有许多服务器靠手动管理，计划用一个名为 Ansible 的统一部署接口把一切整合起来）

3. 技术开发与探索：

- EVM 对象格式（EOF）：继续推动将其纳入 Ethereum 和 ETC（ETH 将于 2024 年下半年进行的 Prague 硬分叉可能包含 EOF，但它正与 Verkle 树竞争）
- EIP 1559：我们将探索在 ETC 上启用它，让 ETC 在这方面也与 Ethereum 完全对齐
- Verkle 树：我们将研究在没有信标链的情况下它对 ETC 的影响（Patricia Merkle 树将被 Verkle 树取代，以支持无状态客户端）
- 面向隐私的 Geth 部署：我们将研究为 ETC 的节点软件加入 VPN 服务等隐私技术
- 加强回归测试并实现发布流程自动化（以便更好地检查新版本对旧版本的影响等）

Istora Mandiri 本人提出了以下发展路径：

1. 采用 Erigon 客户端：

- Ethereum Classic 的一条可行路径是采用 Erigon 客户端，这会让网络更安全、门槛更低。Erigon 能在更便宜的硬件上实现更快的同步和验证，对更广泛的用户很有吸引力，也能增强 ETC 网络。

2. 可升级性与 EVM 对象格式（EOF）：

- ETC 的另一个可行方向是实现 EVM 对象格式（EOF），从而让以太坊虚拟机具备可升级性。EOF 对 ETC 特别有用，因为它为不向后兼容的更新打开了大门，同时又能坚持“Code is Law”原则。这也为更轻松地采用其他项目的 EVM 创新铺平了道路。

3. 面向 L2 和隐私的密码学原语：

- ETC 还可以加入与 Ethereum 主网计划中类似的密码学原语，以支持 L2 协议并增强隐私功能。这些新增内容将为扩容和全面提升网络功能打下坚实基础。

4. L2 扩容与兼容性：

- 虽然 Ethereum 主网的长期目标是在第一层实现分片，但目前大量精力都集中在 rollup 等 L2 协议上。ETC 可以利用这些技术并加以采用，以实现兼容和扩容。这将让 Ethereum Classic 与更广泛的 Ethereum 生态系统同步发展。

而我在最近一篇文章中提出的路线图如下：

1. 取消 MESS（修正指数主观评分）：很高兴告诉大家，这已经通过 ETC 硬分叉 Spiral 实现，该硬分叉已于 2024 年 2 月 5 日在主网激活！

2. 把 Core Geth 迁移到 Ethereum Classic 社区的 GitHub 仓库：这将恢复社区对节点客户端软件的主权。

3. 通过账户和 EVM 版本系统解决向后兼容问题：这将消除每次硬分叉时智能合约可能失效的风险。

4. 开发一个可以轻松审计 ETC 实际供应量的工具：这将让 ETC 的准确供应量变得确定。

5. 把区块大小设为 800 万 gas：这有助于控制膨胀，并取消矿工更改区块大小的能力，最近就发生过这种情况。

---

**感谢阅读本文！**

想进一步了解 ETC，请访问：https://ethereumclassic.org
