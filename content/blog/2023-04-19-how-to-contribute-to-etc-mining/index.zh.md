---
title: "挖矿"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=TbsxAUtlcjk}

---

这是系列文章的第五部分，该系列将介绍通过各种方式为 Ethereum Classic（ETC）做贡献。

本系列的视频和文章标题都会包含“如何为 ETC 做贡献：”，后接以下主题：

1. 改进提案流程（ECIP）
2. 社区网站
3. 社区推文
4. 社区志愿服务
5. 挖矿
6. 运行节点
7. 捐款
8. 构建 DApp

## 什么是挖矿？

Ethereum Classic（ETC）区块链是一个遍布全球的计算机网络，致力于维护一个记录账户、余额以及称为智能合约的去中心化软件程序的账本。

用户要在 ETC 上转账或使用基于智能合约的去中心化应用（DApp），就需要向网络发送交易。这些交易会被传播并复制到系统中的所有计算机上。

交易被纳入网络数据库（该数据库同样完整复制在所有参与的计算机上）的方式是，由其中一部分机器进行大量计算工作、消耗大量电力，生成一个密码学印章（也叫哈希），用来封装一批批的交易（称为区块），然后把这些区块发送给网络的其他部分进行验证并纳入数据库（这就是“区块链”一词的由来）。

生成这个需要大量计算工作的密码学印章的过程叫作挖矿，做这项工作的计算机叫作矿工。

## 挖矿生意

通过挖矿为 ETC 做贡献，既是支持网络的一种方式，也是一门好生意！

它的运作方式是，矿工每生产一个被纳入区块链的区块，网络就会用新发行的币向该矿工支付奖励。

支付给矿工的区块奖励按预定的时间表递减。从 2015 年开始的第一个纪元为五百万个区块，Ethereum Classic 的区块奖励为每个区块 5 ETC。第二个纪元，即接下来的五百万个区块，奖励减少 20%，降至每个区块 4 ETC。之后的纪元又降至 3.2 ETC。最近一次减产后，当前纪元的奖励为每个区块 2.56 ETC。今后每过五百万个区块的一个纪元，奖励都会继续减少 20%，直到完全减为零。

由于 ETC 的供应上限为 210,700,000 ETC，而截至撰写本文时已发行 140,313,583 枚，因此还有 70,386,417 枚待发行。按当前约 $20 的 ETC 价格计算，这些收入估值为 $1,407,728,340，其中 $770,231,821 将在未来 10 年内支付给矿工。

不过，由于其固定的货币政策、持续的增长、出色的市场定位以及安全保障，挖矿收入很可能会大大高于这个数字。

## Ethereum Classic 的潜力

如上一节所述，ETC 在市场上占据着非常有价值的位置。它是全球最大的工作量证明智能合约区块链，撰写本文时市值约为 $3 billion，是仅次于 Bitcoin、DogeCoin 和 Litecoin 的全球第四大工作量证明区块链。

由于市场上几乎所有其他智能合约区块链都采用权益证明，这是一种安全性差得多、容易走向中心化的共识机制，ETC 可以被视为全球最安全的可编程去中心化平台。

再加上其坚定的核心原则和有上限的供应量，ETC 的潜力不可限量。

矿工可以收获这份潜力，因为凭借其盈利能力，挖矿本身就是一种以折扣价获得 ETC 的方式。

## Ethereum Classic 的挖矿算法

Ethereum Classic 的独特之处之一是 ETC Hash 挖矿算法。

由于 Ethereum 在转向权益证明之前使用的是 ETH Hash 算法，Ethereum Classic 必须让自己的挖矿方式与之区分开来，以抵御来自 Ethereum 算力的 51% 攻击。ETC Hash 由此诞生。

ETC Hash 是对 ETH Hash 的修改，其中的一个组件 DAG（挖矿过程中必须使用的一个大文件）被缩小，增长速度也被放慢，使每张显卡配备 3GB、4GB 和 6GB 显存的 GPU 矿工能在更长时间内挖 Ethereum Classic，直到 DAG 增长超出其硬件限制。

对于拥有这些设备、或能在二手市场上低价购入这些设备的小矿工来说，这是一个很大的好处。

## 挖矿设备

Ethereum Classic 可以用 ASIC 矿机高效挖矿，这是专门配置、只用于挖 ETC Hash 和 ETH Hash 算法的计算机；也可以用 GPU 矿机挖矿，这是普通的图形处理计算设备，只要软件和配置正确就能挖 ETC。用 CPU 挖 ETC 的效率非常低。

由于市场竞争已经非常激烈，建议购买 ASIC 矿机来挖 ETC。我们已经评测过 [iPollo V1 Mini SE Plus ASIC 矿机](/blog/2023-03-14-mining-ethereum-classic-with-an-ipollo-asic-through-2miners-pool/)，很快还会发布一篇关于 Bitmain Antminer E9 ASIC 矿机的文章。

可以通过以下链接购买这些矿机：

**购买 iPollo：** https://ipollo.com/products/ipollo-v1-mini-se-plus

**购买 Antminer：** https://bt-miners.com/products/bitmain-antminer-e9

## 矿池

矿池是把全球众多矿工聚集起来的公司，这些矿工贡献自己的算力来生产区块。

矿池的好处是能让矿工的现金流更平稳，因为加入更大的算力群体后，出块的频率更高，而且矿池会把收益在时间上均匀地分配。

作为这项服务的回报，矿池会从奖励中抽取一定比例作为佣金，通常在 1% 到 3% 之间。

ETC 上常见的矿池有：

**F2pool：** https://f2pool.io/mining/guides/how-to-mine-ethereum-classic/

**2miners：** https://etc.2miners.com/

**Ethermine：** https://etc.ethermine.org/

**Poolin：** https://help.poolin.me/hc/en-us/articles/5027017873689-Poolin-Supports-ETC-Mining

**Antpool：** https://support.antpool.com/hc/en-us/articles/5984283054745-ETC-Mining-Instruction

*免责声明：本文提及某些挖矿设备和矿池的品牌及服务，并不必然构成或意味着本网站或其管理员对它们的认可、推荐或偏好。我们与这些品牌没有任何商业关系，也不收取任何费用或联盟营销佣金。在购买挖矿设备或使用矿池之前，请自行研究。*

---

**感谢阅读本文！**

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
