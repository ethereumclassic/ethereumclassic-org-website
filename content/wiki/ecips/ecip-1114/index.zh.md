---
title: Ethereum Classic 资金提案流程
summary: 定义 Ethereum Classic 资金提案（ECFP），即向 Olympia 国库申请资金、对申请投票并拨付的无需许可流程。
translation: machine
---

[[cody-burns]] 和 [[chris-mercer]] 于 2025-07-04 创建了 ECIP-1114。任何人都可以提交 ECFP，其中包含标识符、收款方、金额和元数据。提案从提交开始，经过依据 [[ecip-1113]] 进行的 Olympia DAO 投票，再进入带时间锁的执行。

每笔拨款都绑定到其链下元数据的哈希，国库只能看到不透明的目标地址、金额和调用数据载荷。为防范垃圾提案，该 ECIP 设定了参与门槛、提交冷却期和草案评审期。它还描述了一个可选的、在怀俄明州注册的 Ethereum Classic DAO LLC，用于处理法币支付，对国库没有任何权限。

ECIP-1114 不增加任何共识逻辑，是一份草案。
