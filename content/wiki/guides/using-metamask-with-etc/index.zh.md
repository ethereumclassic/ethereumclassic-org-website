---
title: "在 MetaMask 中使用 ETC"
summary: "如何通过 Chainlist 或自定义网络把 Ethereum Classic 网络（链 ID 61）添加到 MetaMask，然后持有 ETC 并使用 ETC 应用。"
translation: machine
---

在 MetaMask 的网络设置中添加自定义网络。从列表中选择可用的主网 RPC，保存前核对以下信息。下方截图拍摄于 2021 年。

- Network Name：`Ethereum Classic`
- New RPC URL：[Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID：`61`
- Currency Symbol（可选）：`ETC`
- Block Explorer URL（可选）：`https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> 本文[由 Etherplan 撰写](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/)。更多 Ethereum Classic 教程、理论和加密货币概念，请访问 [etherplan.com](https://etherplan.com)。

## 第 1 步：登录 MetaMask

第一步是登录并解锁你的 MetaMask。

![第 1 步](./01.png)

## 第 2 步：查看初始界面

你会看到平常的初始界面。这里默认网络是 Ethereum（ETH），你的账户照常显示。当你使用过其他网络后，解锁 MetaMask 时会默认显示上一次使用的网络。

在我的例子中，初始网络显示为 Ethereum，我的 ETH 账户 `0x48c1...EfF3` 余额为零。

![第 2 步](./02.png)

## 第 3 步：打开网络下拉菜单

下一步是打开网络下拉菜单。点击显示默认网络的那一栏即可。

如上图所示，默认的网络列表包括 Ethereum 主网及其最常用的几个测试网。

“Local Host 8545”是在你本机运行 Ethereum 节点时连接该节点用的。

“Custom RPC”用于添加自定义网络，这里要添加的是 ETC。

“RPC”是“remote procedure call”（远程过程调用）的缩写，指程序调用远程机器上其他程序时所用的协议。

![第 3 步](./03.png)

## 第 4 步：选择 Custom RPC

因此，下一步是点击“Custom RPC”。

![第 4 步](./04.png)

## 第 5 步：查看新网络表单

选择“Custom RPC”后，你会看到添加网络的表单。表单顶部有一条安全提示，下面有五个空白字段，用于填写你要使用的新网络：

- Network Name：要添加的网络名称。
- New RPC URL：要添加的网络的 RPC 地址。
- Chain ID：向要添加的网络发送并定向交易所用的 ID。
- Currency Symbol（可选）：要添加的网络的货币符号。例如，“ETH”是 Ethereum 的符号，“ETC”是 Ethereum Classic 的符号。
- Block Explorer URL（可选）：MetaMask 为每个网络提供区块浏览器链接，用来查看账户历史、新发送的交易和余额，所以这里要填写所添加网络的区块浏览器。

![第 5 步](./05.png)

## 第 6 步：填写 Ethereum Classic 网络信息

- Network Name：`Ethereum Classic`
- New RPC URL：[Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID：`61`
- Currency Symbol（可选）：`ETC`
- Block Explorer URL（可选）：`https://etc.blockscout.com`

## 第 7 步：在网络下拉菜单中查看 Ethereum Classic

添加 ETC 后，你会在网络下拉菜单中看到它已加入网络列表。

![第 7 步](./07.png)

## 第 8 步：你会在 ETC 上看到同一个账户

进入账户后，你会发现它和你的 ETH 账户相同。在我的例子中，仍是同一个 `0x48c1...EfF3` 账户。

这是因为 ETH 和 ETC 使用相同的账户格式，所以 Ethereum 上的账户也可以在 Ethereum Classic 上使用。

你也许还记得，我的 ETH 账户余额为零，但现在同一个账户在 Ethereum Classic 上显示有 1 ETC 的余额。这是因为我为了演示，在 Ethereum Classic 网络上向这个账户转了 1 ETC。

还要注意，网络栏现在显示的是 ETC 网络，余额也改用“ETC”符号显示。

![第 8 步](./08.png)

## 第 9 步：你可以用同一个账户切回 Ethereum

由于两个网络使用相同的账户格式，你可以切回 Ethereum 主网，再次看到同一编号的 ETH 账户。

![第 9 步](./09.png)

## 第 10 步：你可以用同一个账户切回 Ethereum Classic

要使用 ETC 网络，只需在网络下拉菜单中再次选择 Ethereum Classic，就会重新看到你的 ETC 余额。

![第 10 步](./10.png)

//

祝你投资和使用 ETC 一切顺利！

---

**Code is Law**

## 当前网络信息

上面的截图摄于 2021 年 3 月，此后 MetaMask 的菜单已有变化。MetaMask 的支持页面现在介绍两种方式。一种是在 Networks 下选择“Add a custom network”。另一种是在 Chainlist 上连接钱包，然后点击“Add Chain”。MetaMask 提醒，Chainlist 的数据不由它维护，批准前请核对信息。Chainlist 上的 Ethereum Classic 条目使用链 ID 61（0x3d）和符号 ETC，并列出 https://etc.blockscout.com 作为 Blockscout 浏览器。第 6 步中较早的 blockscout.com/etc/mainnet 地址已迁移到那里。在浏览器扩展中添加的网络不会同步到 MetaMask Mobile，因此需要在每台设备上分别添加 ETC。
