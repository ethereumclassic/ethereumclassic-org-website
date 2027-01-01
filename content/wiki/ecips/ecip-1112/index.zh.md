---
title: 主权金库
summary: 定义主权金库（Sovereignty Vault），即按 ECIP-1111 接收 ETC 基础费用收入的永久地址，以标准的 OpenZeppelin 可升级代理部署。
translation: machine
---

[[cody-burns]] 和 [[chris-mercer]] 于 2025-07-04 创建了 ECIP-1112。2025-07-04 的公告将其列为“Olympia Treasury Contract”，现行文本称之为主权金库（Sovereignty Vault）。

该地址由启用 [[ecip-1111]] 的分叉固定在客户端链配置中，其背后的逻辑则保持可升级。该 ECIP 要求使用未经修改的 OpenZeppelin `TransparentUpgradeableProxy`，其升级权限在构造时设定且不可转移。每个实现合约都必须以账户自身的余额确定可支出金额，因为共识层记账不执行任何合约代码，永远不会更新内部计数器。

在排定启用区块之前，合约必须已部署并可供检查，其地址、经验证的源代码和角色表须公开发布。ECIP-1112 本身不增加任何共识规则。余额的治理交由其他 ECIP 处理，例如 [[ecip-1113]] 和 [[ecip-1114]]。它是一份草案。
