---
title: Olympia DAO 治理框架
summary: Olympia DAO 的治理框架草案，包括 Governor、投票模块和时间锁，它们是从 Olympia 国库支出资金的唯一途径。
translation: machine
---

[[cody-burns]] 和 [[chris-mercer]] 于 2025-07-04 创建了 ECIP-1113。它规定了模块化的 Governor、投票模块、时间锁和执行器，参照 OpenZeppelin 的 Governor 和 Timelock 合约设计。这些组件合在一起，是唯一获准使用 [[ecip-1112]] 中国库提款接口的调用方。

Olympia DAO 启动时没有治理代币。投票模型、参数或模块的变更通过 Olympia 改进提案（OIP）进行，该流程由本 ECIP 定义。它还描述了可选的紧急暂停和执行防护模块，以及用于下放支出领域的子 DAO 流程。

资金申请遵循 [[ecip-1114]]。该 ECIP 位于应用层，本身无需任何共识改动，是一份草案。
