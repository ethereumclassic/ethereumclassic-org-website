---
summary: "Ethereum Classic 改进提案（ECIP）流程概述，以及按状态和类型列出的全部 ECIP 表格。"
sections:
  - title: "全部 ECIP"
    description: "这里收录了所有 ECIP，无论结果如何。Final 表示已采纳，Active 表示正在使用。Draft 仍是提案，其余的则已被否决、撤回，或被其他 ECIP 取代。"
translation: machine
---

## [Ethereum Classic 改进提案](https://ecips.ethereumclassic.org/)

### 概述

本文概述 Ethereum Classic 改进提案（ECIP）流程。如需查看 ECIP 流程的完整说明，请阅读 ECIP-1000。这份正式文件经粗略共识，被 Ethereum Classic（ETC）生态普遍认可为提出 ETC 协议新标准变更、信息类文件或 ECIP 流程建议的最合适体系。

### 入门

阅读 ECIP-1000 后，fork 代码仓库，使用提供的 ECIP markdown 模板把你的 ECIP 添加进去。然后向 Ethereum Classic ECIPs 仓库发起 Pull Request 提交。

### 参与者类型

阅读本概述和上面推荐的其他文件后你会看到，ECIP 的生命周期中有多方参与：

- **ECIP 作者：** 就是你！作者是有意通过撰写新的 ECIP 来改进 ETC 的人，因此需要了解流程如何运作，才能有效地提出协议变更、信息类或流程类改进。作者还要跟进 ECIP 生命周期的每个状态阶段，从下文所述的“draft”到“active”，让提案落地。否则，ECIP 最终可能会被拒绝。
- **编辑：** 编辑是开发者，主要是 ETC 志愿者，也是 Ethereum Classic Github 组织的成员。他们的职责包括但不限于为 ECIP 分配编号、合并 ECIP、将其列入 ECIP 目录、检查其是否就绪、合理和完整、是否遵循了状态阶段，并核查其动机、准确性和许可条款是否恰当。
- **开发团队：** ETC 有多家开发公司和志愿开发者，分别维护不同的节点客户端。由于这些开发者致力于维护 Ethereum Classic 的核心协议，他们被称为“核心开发者”或“核心开发团队”。核心开发者负责提出新提案，或审查、接受或拒绝其他开发者或团队的提案。接受新变更后，他们会将其合并到自己为 ETC 网络维护的客户端中。
- **实施者：** ECIP 被接受并合并后，最后一步是由矿工、矿池、钱包运营方、交易所和其他全节点运营者安装或升级节点，整合新变更。这些在网络中运行节点的参与者被称为“实施者”。
- **用户：** 用户或终端用户可以是普通消费者、企业、政府、非经济节点运营者、投资者或其他类型的用户。他们看到实施者升级系统后，便采用新规则来发送交易、管理智能合约或使用 ETC 上的应用。
  讨论参与者：根据 ECIP 流程，作者在推进 ECIP 时会公开提案供讨论。讨论在公共论坛、Github 或开发者会议上进行。讨论参与者可以是 Ethereum Classic 客户端的核心开发者或志愿开发者、Github 上愿意贡献有理有据意见的任何开发者，以及 ETC 生态中其他感兴趣的利益相关者或参与者。

### 贡献步骤

- 阅读 ECIP-1000。
- 点击右上角的“Fork”，fork 代码仓库。
- 把你的 ECIP 添加到你 fork 的仓库中。仓库里有 ECIP markdown 模板。
- 向 Ethereum Classic 的 ECIPs 仓库提交 Pull Request。

ECIPs 网站：https://ecips.ethereumclassic.org/
