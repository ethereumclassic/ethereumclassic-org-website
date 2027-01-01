---
title: "通过 2Miners 矿池用 iPollo ASIC 挖 Ethereum Classic"
translation: machine
---

---
**你可以在这里收听或观看本期视频：**

::video{provider=youtube id=GszUmy3L48M}

---

## 挖 Ethereum Classic

自 2022 年 9 月 Ethereum 迁移到权益证明共识算法以来，Ethereum Classic（ETC）的算力大幅增长。

因此，无论按算力还是市值计算，ETC 如今都是全球最大的工作量证明智能合约区块链。

由于许多个人和企业正计划进入挖矿行业，特别是挖 ETC，我们将推出一个基础设施系列，讲解如何开始挖 Ethereum Classic。

本文介绍如何使用 iPollo ASIC 矿机，通过 2miners 矿池挖 ETC。

![ETC 算力增长。](./intro.png)

## 1. 购买 iPollo 矿机

第一步是直接从 iPollo（总部位于香港，可发货至全球）购买 ASIC 矿机，或者在 Amazon 上购买。

iPollo 有三款支持 ETC 的型号。今天我们介绍的是 V1 Mini SE Plus，可以通过以下链接购买：

iPollo（香港）：
https://ipollo.com/products/ipollo-v1-mini-se-plus

Amazon（美国）：
https://www.amazon.com/dp/B0BHPLSX7V

*免责声明：我们与 iPollo 或 Amazon 没有任何关系，也不收取任何佣金或推广费用。*

![在 iPollo 或 Amazon 购买。](./1.png)

## 2. iPollo ASIC 矿机开箱及所需组件

收到 iPollo V1 Mini SE Plus 后，你会得到四样东西：

1. iPollo V1 Mini SE Plus 矿机
2. 一个变压器
3. 一根交流电源线
4. 一张印有帮助页面二维码的说明卡

搭建挖矿环境还需要你自己准备另外三样东西：

1. 一根网线，用于连接本地局域网
2. 本地局域网，也就是你家里或办公室的网络连接（本例中我们使用 Cox）
3. 你的电脑，用于在浏览器中管理 iPollo ASIC 应用

*注：由于我们使用 MacBook Pro 电脑，需要通过以太网把 iPollo 连接到本地局域网；如果你使用 Windows 电脑，也许可以在电脑的 WiFi 网络列表中找到 iPollo 矿机。*

![iPollo 开箱。](./14.png)

## 3. iPollo ASIC 矿机的安装与连接

安装矿机时，先把网线一端接到 iPollo ASIC 矿机上，另一端接到局域网调制解调器上。

然后，按图示把变压器接到 iPollo ASIC 矿机上，再把交流电源线接到变压器和墙上的电源插座。

![iPollo 连接。](./3.png)

## 4. 在本地局域网中找到 iPollo ASIC 矿机的网址

矿机连接好并通电后，你需要在本地局域网中找到它的 IP 地址，这样才能在电脑浏览器中访问它的应用（你的电脑也需要通过网线或 WiFi 连接到本地局域网）。

具体做法是，访问局域网调制解调器的 IP 地址（如果不知道，可以上网搜索或向网络服务商询问），进入调制解调器的管理应用，在“已连接设备”或类似栏目中找到 iPollo 矿机，然后点击查看它的具体 IP 地址。

在本例中，我们的网络服务商是 Cox，iPollo 矿机的 IP 地址是 192.168.0.180。

![iPollo 网址。](./4.png)

## 5. 登录 iPollo ASIC 应用

知道 iPollo 矿机的 IP 后，就可以在浏览器中输入它来访问应用，这个应用就托管在矿机本身。

在本例中，我们在浏览器中输入 192.168.0.180（因为是本地连接，不要输入“https”或“http”前缀），进入了 iPollo 应用的登录页面。

登录时，用户名输入“root”，密码输入“root”（别担心，下一步就会修改密码）。

![登录页面。](./5.png)

## 6. 修改 iPollo ASIC 矿机应用的密码

出于安全考虑，这一步需要修改 iPollo 上应用的密码。

进入左侧菜单的“Password Change”标签页，输入新密码，然后点击“Save”。

![修改密码。](./6.png)

## 7. 设置矿工凭据

要设置矿工凭据（让 iPollo 矿机指向你在 2miners 矿池账户的配置数据），请进入左侧菜单的“Miner Configuration”标签页。

进入该页面后，在页面顶部中间的下拉菜单中，把默认挖矿算法从 ETHASH 改为 ETCHASH。

![矿工配置。](./7.png)

## 8. 从 2miners 矿池获取矿工设置信息

现在需要去 2miners 获取你的凭据或配置数据。请访问：

https://etc.2miners.com/help 

在那里按照说明创建一个 ETC 钱包，或者如果你愿意，也可以使用已有的钱包。

然后，找到该页面下方“ASIC Settings”中给出的说明。内容如下：

**URL: stratum+tcp://etc.2miners.com:1010**

**Worker: YOUR_WALLET_ADDRESS.ASIC_ID**

**Password: x**

![来自 2miners 的矿工设置。](./8.png)

## 9. 在 iPollo 上输入配置

现在回到 iPollo ASIC 矿机应用，在“Miner Configuration”页面输入你的配置。本例中我们使用了下图所示的账户，后缀为“ASIC_ID”，你也可以使用任何编号，比如 ASIC_1 或 ASIC_28 等。这个 ID 是为了在你有多台矿机指向 2miners 时能够分别识别它们。

按图示在相应字段中输入配置，然后点击“Save & Apply”。本例中我们的矿工配置数据是：

**Pool 1: stratum+tcp://etc.2miners.com:1010**

**Worker: 0x69f0da9aC5196e8817af39a2F1E0d43209946039.ASIC_ID**

**Password: x**

![输入配置数据。](./9.png)

## 10. 查看矿机的统计数据

保存并应用矿工配置数据后，你的 iPollo ASIC 矿机就会开始为 2miners 挖矿。你可以进入左侧菜单的“Running Overview”标签页，实时查看矿机的运行情况。

需要等待 5 到 10 分钟，让 iPollo 与 2miners 通信并建立连接。过一段时间，你会看到图表中的曲线开始上升，指向你 2miners 账户的算力在增加。你还能看到其他统计数据，例如矿机温度、风扇转速以及 iPollo 当前的算力输出。

![查看挖矿统计。](./10.png)

## 11. 确认工作是否被接受

接下来，你会想确认 iPollo 的工作是否真的被 2miners 矿池接受。请进入左侧菜单的“Information Overview”标签页查看统计数据。

在本例中，编号为“0”的设备（我们的矿机）已启用并处于活动状态。针对它所指向的 URL，它已完成 44 次工作，其中 8 次被接受，从开始挖矿到现在已过去 6:38 分钟。

从现在起，只要矿机开着，它就会一直为 2 miners 挖矿。

![已接受的工作。](./11.png)

## 12. 定期在 2miners 查看矿工统计数据 

由于你的 iPollo ASIC 矿机参与了矿池，随着矿池为 ETC 不断出块，你很快就会按照矿池的规则获得收益。你可以在下面的网址后加上你的账户，查看账户和余额（本例展示的是我们使用的账户）：

https://etc.2miners.com/account/0x69f0da9aC5196e8817af39a2F1E0d43209946039

![在 2miners 查看你的账户。](./12.png)

**恭喜！你现在已经在通过 2miners 矿池用 iPollo V1 Mini SE Plus 挖 ETC 了！**

---

**感谢阅读本文！**

想了解适用于 ETC 的各款 iPollo ASIC 矿机，请访问：https://ipollo.com/collections/etc-miner

想了解 2miners 的 ETC 矿池，请访问：https://etc.2miners.com

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
