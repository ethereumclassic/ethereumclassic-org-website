---
title: "改进提案流程（ECIP）"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=ktt_4ATtiWM}

---

**这是系列文章的第一篇，该系列将介绍以多种方式为 Ethereum Classic 做贡献的方法。**

本系列的视频和文章标题都以“如何为 ETC 做贡献：”开头，后接以下主题：

1. 改进提案流程（ECIP）
2. 社区网站
3. 社区推文
4. 社区志愿服务
5. 挖矿
6. 运行节点
7. 捐款
8. 构建 DApp

---

## 什么是 ECIP 流程？

互联网协议通常都有改进提案流程，供工程师和计算机科学家提出修改、升级或修复建议。

在加密货币领域，方法几乎相同。Bitcoin 等项目有“Bitcoin 改进提案”流程（BIP），Ethereum 有“Ethereum 改进提案”流程（EIP），Ethereum Classic 则有“Ethereum Classic 改进提案”流程（ECIP）。

在这期视频中，我们将介绍 ECIP 流程的各个部分，包括谁可以参与贡献，以及流程如何运作。

## 谁可以为 ECIP 流程做贡献？

全世界大约有 3000 万名软件开发者，其中大多数人使用名为 GitHub 的软件开发和版本控制平台。所以理论上，所有 GitHub 用户都可以为 ECIP 流程做贡献。

不过现实是，历来对 Ethereum Classic 这类项目贡献最多的，是专业的软件工程师和计算机科学家。

当然，并不一定非得是软件工程师或计算机科学家才能为区块链项目做贡献。好主意就是好主意。也有不少非技术参与者为 Ethereum Classic 这样的系统提出过改进的例子。

## 注意：Ethereum Classic 中的无需许可悖论

![并非每个想法都会被接受](./ecip-permissionless-paradox.png)

不过，做出贡献并不等于获得批准或被采纳。

一份 ECIP 可以提交到流程中，但如果它与 Ethereum Classic 的理念和原则不一致，很可能会被拒绝。

业内甚至有提案被正式批准、却从未被实际的区块链网络运营者采纳的例子。这些情况有时导致了网络分裂或分叉。

ETC 尤其坚持对运行中的网络无需许可访问的严格理念，但这并不意味着任何人都可以无需许可地提出任何类型的修改。这种表面上的矛盾被称为无需许可悖论。


## ECIP 网站

![ECIP 网站。](./ecip-website.png)

要开始了解 ECIP 流程，最好的方式是访问 Ethereum Classic 的 [ECIP 网站](https://ecips.ethereumclassic.org)。

网站上整理并分类了所有历史提案，方便你研究和分析。

这些文档包含了每次提案中进行过的讨论，可以让你大致了解 ECIP 提案者在提出新想法时需要做多少准备、考虑得多周全。

## ECIP GitHub 代码仓库

![ECIP GitHub 代码仓库。](./ecip-repo.png)

熟悉了历史上的 ECIP 之后，就可以前往 GitHub 上的 ECIP 代码仓库，所有实际工作都在那里进行。

代码仓库位于 [github.com/ethereumclassic/ECIPs](https://github.com/ethereumclassic/ECIPs)，你可以在那里找到多种资源，包括：

- specs 文件夹，里面有 Ethereum Classic 的所有 ECIP。
- 一份 README 文件，你可以按照它发起提案。
- ECIP-1000，其中规定了流程的规则。
- ECIP-X，可以作为撰写第一份 ECIP 的模板。

## ECIP 规则

ECIP 流程的所有规则都写在编号为 1000 的 ECIP 中，也就是 [ECIP-1000](https://github.com/ethereumclassic/ECIPs/blob/master/_specs/ecip-1000.md)。

一定要阅读这些规则，因为任何偏差或错误都可能让你的提案一提交就被否决。

ECIP-1000 也相当于一份必须遵守的行为准则，包括以下部分：

- 需要遵循的步骤
- ECIP 的格式和结构
- ECIP 的类型
- ECIP 的状态推进
- ECIP 必须采用的许可方式

## ECIP 编辑

![ECIP 编辑名单。](./ecip-editors.png)

ECIP 流程的另一部分是编辑流程，同样在 ECIP-1000 中有说明。

提交 ECIP 后，现任指定编辑会阅读并给出意见。编辑是志愿者，负责确保 ECIP 规则得到遵守、提案格式规范，并确保提案者和想法不是垃圾信息或虚假内容。

与 ETC 乃至整个区块链的公开社区不同，ECIP 流程和讨论必须以尊重、专业的方式进行，想法必须表述周详，有扎实的论据、假设，必要时还要有具体的证明。

## ECIP 类型

进入流程的 ECIP 分为三大类：

- **标准类（Standard track）：** 这类 ECIP 是修改或升级 ETC 网络协议的提案。它们还可以进一步细分为核心修改、网络修改、接口修改，或 ETC 最佳实践提案。
- **元 ECIP（Meta ECIP）：** 这类提案描述 ETC 生态应如何以特定方式进行修改或实施 ECIP 的流程。
- **信息类 ECIP（Informational ECIP）：** 这类 ECIP 通常不是具体的修改提案，而是对设计问题、警示或其他重要议题提供评论和分析。

## ECIP 状态与阶段

![ECIP 状态阶段。](./ecip-status.png)

如前所述，在保障真正的去中心化和无需许可方面，Ethereum Classic 是一个非常坚守原则、要求严格的网络和生态。

这意味着 ECIP 最终可能被批准、被拒绝，或者在需要进一步工作或分析时被推迟。

为了清楚掌握 ECIP 的状态，编辑和提案者必须为其标注特定的状态标签，以便追踪。这些状态标签是：

- **Draft（草案）：** 新的 ECIP
- **Last Call（最终征求意见）：** ECIP 已获得普遍共识
- **Accepted（已接受）：** 已获批准
- **Final（最终）：** ECIP 已在软件客户端中集成并测试
- **Active（生效）：** ECIP 已在运行中的网络上实施
- **Rejected（已拒绝）：** 被否决
- **Withdrawn（已撤回）：** 作者将其撤出流程
- **Deferred（已推迟）：** 需要更多工作或时间
- **Replaced（已替代）：** 旧功能被新功能取代

## ECIP 模板

![ECIP 模板。](./ecip-template.png)

为了让你更轻松地写出第一份 ECIP，GitHub 上的 Ethereum Classic ECIP 代码仓库中有一个名为 [ECIP-X](https://github.com/ethereumclassic/ECIPs/blob/master/ecip-X.md) 的 ECIP 模板，以 markdown 格式示范如何撰写 ECIP。

模板中包含 ECIP 必须具备的基本部分，这些部分在 ECIP-1000 中有定义，分别是：

- 摘要（Abstract）
- 动机（Motivation）
- 规范（Specification）
- 理由（Rationale）
- 实现（Implementation）
- 版权/许可（Copyright/Licensing）

## 欢迎你来贡献！

希望这篇介绍能解答你的疑问，让你了解无论是开发者、工程师、计算机科学家还是非技术人员，都可以如何通过 ECIP 流程为 ETC 协议做贡献。

欢迎你为 Ethereum Classic 做贡献。

好主意永远受欢迎！

---

**感谢阅读本文！**

想进一步了解 ETC，请访问：https://ethereumclassic.org
