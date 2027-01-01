---
title: "EVM 对象格式（EOF）升级详解"
translation: machine
---

---
**你可以在这里收听或观看本期视频：**

::video{provider=youtube id=L3--VZDjRkY}

---

## EVM 需要升级

![ETH 和 ETC 中的 EVM。](./eof-evm-2.png)

自 2015 年 Ethereum 网络上线以来，其最重要的组件之一以太坊虚拟机（EVM）几乎从未升级过。

EVM 是所有 EVM 兼容区块链（包括 Ethereum Classic（ETC））中的一个软件组件，包含 120 多个操作码（opcode），为这些网络提供去中心化的可编程性。

这些年来，曾有多个升级 EVM 的改进提案，但总体上都被搁置，让位于其他目标，比如 Ethereum 向权益证明的迁移。

不过，既然该网络已经完成了向权益证明的合并，EVM 升级就被纳入了下一批改进之中。

## EVM 对象格式（EOF）

![EOF 升级。](./eof-eof-2.png)

EVM 对象格式（EOF）是多年来积累的一组改进提案，它们合在一起，构成了对以太坊虚拟机的一次连贯且逻辑严密的升级。

改进提案称为“以太坊改进提案”，简称 EIP，是格式规范的文档，用于向整个 Ethereum 生态（Ethereum Classic 也是其中一部分）提出想法，从不同技术角度改进系统。

这些 EIP 合在一起，将彻底改善 EVM 的运作方式，所有希望与通用 EVM 标准保持兼容的区块链（例如 ETC）都需要跟进这些变化。

这些提案的动机是解决当前设计中的一些低效、执行成本过高和安全问题。

## EOF 包含的 EIP

![包含的 EIP。](./eof-eips-2.png)

被视为 EOF 升级组成部分的六个 EIP 如下（每个 EIP 的摘要均摘自提案本身）：

- [EIP-3860](https://eips.ethereum.org/EIPS/eip-3860)：将 initcode 的最大长度限制为 49152，并对 initcode 的每个 32 字节块额外收取 2 gas。

- [EIP-3540](https://eips.ethereum.org/EIPS/eip-3540)：为 EVM 引入一种可扩展、带版本号的容器格式，在部署时进行一次性验证。这里描述的版本带来了代码与数据分离的实际好处，也便于将来引入各种变更。

- [EIP-3670](https://eips.ethereum.org/EIPS/eip-3670)：为采用 EOF 格式（EIP-3540）的合约引入合约创建时的代码验证。拒绝包含被截断的 PUSH 数据或未定义指令的合约。旧版字节码（非 EOF 格式的代码）不受此变更影响。

- [EIP-4200](https://eips.ethereum.org/EIPS/eip-4200)：引入三条新的 EVM 跳转指令（RJUMP、RJUMPI 和 RJUMPV），以有符号立即数编码跳转目标。它们适用于大多数（但并非全部）使用场景，并能降低成本。

- [EIP-4750](https://eips.ethereum.org/EIPS/eip-4750)：允许 EOF 格式（EIP-3540）的字节码包含多个代码段，每个代码段代表一个独立的子程序/函数。引入两个新操作码 CALLF 和 RETF，用于调用此类函数和从中返回。禁止使用动态跳转指令。

- [EIP-5450](https://eips.ethereum.org/EIPS/eip-5450)：引入对代码段的扩展验证，保证已验证合约在执行期间既不会发生栈下溢，也不会发生栈溢出。

## EOF 升级预计何时进行？

Ethereum 主网生态计划在 2023 年进行两次升级（也称硬分叉），即 Shanghai 和 Cancún。EOF 相关的 EIP 很可能被纳入第二次升级 Cancún，目标是在 2023 年下半年执行。

再列一次，很可能纳入这次硬分叉的 EIP 有：

- EIP-3860“限制并计量 initcode”
- EIP-3540“EVM 对象格式 v1”
- EIP-3670“代码验证”
- EIP-4200“静态相对跳转”
- EIP-4750“函数”
- EIP-5450“栈验证”

这意味着，如果一切按计划进行，Ethereum 网络的 EVM 将在 2023 年底完成全面升级，而 Ethereum Classic 区块链将在 2024 年上半年前与新的 EVM 标准规范完全兼容。出于安全考虑，也因为它是一条更保守的区块链，ETC 通常会等待 3 到 6 个月再跟进新的升级。

## ETC Cooperative 对 EOF 的贡献

![ETC Cooperative 对 EOF 的贡献。](./eof-etc-coop-2.png)

ETC Cooperative 是一家致力于支持 Ethereum Classic 网络的非营利组织。其职能之一是维护和升级 ETC 的协议和软件客户端：Core Geth、Hyperledger Besu 和 Erigon for ETC。

负责这些工作的核心开发者是 meowsbits 和 Chris Ziogas（Core Geth 和 Erigon for ETC），以及 Diego López León（Hyperledger Besu）。

ETC Cooperative 对 EOF 项目的贡献是：核心开发者 meowsbits 和 Chris Ziogas 将协助升级 Erigon 软件客户端，即 Erigon for ETC 客户端的上游主分支；Diego López León 将协助升级 Hyperledger Besu，即支持 ETC 的该客户端主分支。

这对 Ethereum Classic 的好处是，它必然会继承 EOF 升级，因为 Erigon for ETC 是 Erigon 的下游客户端，会与 EVM 标准保持兼容，而 Hyperledger Besu 在其主分支中就支持 ETC 网络。

ETC Cooperative 对 EOF 升级的另一项贡献是，它将通过与工程师 Charles Cooper 和 Harry Kalogirou 签约来支持 Vyper 团队。

Vyper 是另一种智能合约语言，因此这是测试 EOF 的又一条途径。

## EOF 升级的预期效果

ETC Cooperative 执行董事 Bob Summerwill 表示，EOF 本质上是为字节码加上了 EVM 以前缺少的结构和版本管理。

EOF 有助于在不破坏向后兼容性的前提下实施未来的升级，还能在编译时进行更好的预先分析。

换句话说，它会让系统更便宜、更快、更安全。

智能合约作者的工作不会有任何变化，只是编译器的输出会更好，消耗的 gas 也更少。

Summerwill 认为，这是在考虑让 ETC 协议逐步固化之前，为数不多的“必须要有”的 EVM 变更之一。

## 结论

EVM 最初的设计目标是简洁、减少规范中的歧义、节省空间、针对预期用例进行专门化、高安全性以及便于优化。

令人惊叹的是，这些目标在很大程度上都实现了。不过，多年来也出现并发现了一些问题，人们提出了多个提案，但一直被推迟。

解决方案就是 EOF 升级及其累积的 EIP。

这次升级无疑是行业中的一个重大项目和重大变革。

---

**感谢阅读本文！**

想了解更多关于 EOF 升级的信息，请访问：https://notes.ethereum.org/@ipsilon/eof1-checklist

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
