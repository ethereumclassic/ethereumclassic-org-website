---
title: "用 Jasminer X16-Q 高通量静音服务器挖 Ethereum Classic"
translation: machine
---

---
**本文的视频版本：**

::video{provider=youtube id=U0htDxAIkJw}

---

![](./banner.png)

作为一条工作量证明区块链，挖矿是 Ethereum Classic（ETC）的一项重要功能。

矿工的工作是不断收集交易，把它们打包成批，并完成大量工作、耗费大量电力，生成一个密码学印章来封存区块。

然后，他们把区块发送给网络的其他部分，由网络验证交易和密码学印章，并用新产生的 ETC 币向矿工支付报酬。

这个过程对 ETC 的无需许可和抗审查至关重要，因为工作量证明本身就是让网络在全球范围内保持去中心化的焦点。

在本文中，我们将介绍如何使用 Jasminer X16-Q 高通量静音服务器挖 ETC，既为网络做贡献，又能赚钱。

## 1. 购买 Jasminer X16-Q

![](./1.png)

第一步是购买 Jasminer X16-Q。我们找到了三个购买渠道：Jasminer 厂家、Amazon 和 Miner Bros。

Jasminer 官网上可能显示“缺货”，但其管理层在 POW Summit 上告诉我们，他们有现货。

可以购买 Jasminer X16-Q 的链接如下：

- Jasminer.com：https://www.jasminer.com/#/productDetail/908ad3781bff473ba9155276caa84456

- Amazon：https://www.amazon.com/Jasminer-Ethereum-throughput-Compatible-100V-240V/dp/B0CJBJJXC

- Miner Bros：https://www.cryptominerbros.com/product/jasminer-x16-q-ethereum-classic-miner

我们与本文提到的任何品牌都没有合作协议，也不从中获取任何收入、费用或佣金。

## 2. Jasminer X16-Q 开箱

![](./2.JPG)

收到 Jasminer X16-Q 时，包装里会附带一根服务器电源线、一根网线，以及一根天线（如果你想用 WiFi 连接的话）。

我们的做法是用网线把它连接到本地的 WiFi 路由器。

我们还需要一台升压变压器，因为我们所在的美国 Oklahoma 使用 110 伏电压，而 Jasminer 的输入电压是 200 到 240 伏。

如图所示，我们把 Jasminer ASIC、网线、电源线、变压器（及其电源线）和网络路由器摆在一起，准备连接和设置。

## 3. 连接 Jasminer X16-Q

![](./3.JPG)

要用 Jasminer X16-Q 开始挖 ETC，下一步是连接所有部件并开机。

如图所示，需要连接 3 样东西：

1. 如果你使用变压器，就把 Jasminer ASIC 接到变压器上（如果不用，就直接接到墙上插座）。

2. 把变压器接到墙上的电源插座。

3. 用网线把 Jasminer ASIC 连接到路由器。

所有部件连接好后，打开 Jasminer 背面的电源开关。

## 4. 感受 Jasminer X16-Q 有多安静！

它确实兑现了品牌的承诺，连接好并开始运行 Jasminer 后，它安静得令人难以置信！

我们在本节的短视频中演示了这台 ASIC 有多安静：

::video{provider=youtube id=tG_jkCD2JC0}

## 5. 找到并登录 Jasminer X16-Q 用户界面

![](./4.png)

所有部件都连接好并运行后，你需要在电脑上登录 Jasminer X16-Q 的用户界面。

要做到这一点，你的 Jasminer 和电脑必须连接到同一台路由器。

登录 Jasminer 界面的 IP 地址是：

https://192.168.0.142 

默认的 ID 和密码是：

**ID：** root

**密码：** root

登录后，必须在“Settings”选项卡中修改密码。

## 6. 获取矿池配置信息

![](./5.png)

Jasminer 全部设置好、准备挖矿后，你需要到矿池获取配置信息，把 Jasminer X16-Q 指向该矿池。

我们使用的是 ETC 生态中最大的矿池 F2Pool 来配置和指向我们的 Jasminer。

查找配置数据的链接是：

https://f2pool.io/mining/guides/how-to-mine-ethereum-classic/

在那里，你会看到下面这些数据，复制并输入到 Jasminer 中：

**矿池 URL：** stratum+tcp://etc.f2pool.com:8118

**用户/矿工名：** accountName.workerName

**密码：** 自行设定

下一节我们将说明具体怎么操作。

## 7. 用矿池数据配置 Jasminer X16-Q

![](./6.png)

要把矿机指向你的矿池，再次进入“Settings”选项卡，然后点击“Miner”链接。

在下一个界面中，你会看到可以填写多个矿池数据的表单。这是用于备份的，万一某个矿池宕机，矿机可以切换到另一个。

由于 F2pool 只给了我们一个 ETC 矿池 URL，我们把它填在“Pool 1”部分。

把矿池 URL 复制粘贴到对应的字段中。然后，矿工名必须是你在 F2pool 上的用户 ID，后面加一个点，再加上你给矿机起的编号或名字。

我们用的是自己的 F2pool 用户名，加上数字“28”作为这台 Jasminer 的名字：

**donald1968.28**

密码可以随意设置，我们用的是“123”。

点击页面底部的“SUBMIT”保存数据。

## 8. 在 Jasminer X16-Q 上查看挖矿统计

![](./7.png)

在上一步点击“SUBMIT”后，你就开始挖 ETC 了！

要在 Jasminer 界面上查看统计数据，需要等几分钟，直到仪表盘填充数据。

如本节图片所示，我们已经挖了 50 多分钟 ETC，所以 Jasminer 仪表盘上有这段时间的全部统计数据。

主图表按分钟显示算力。它一直稳定在 1900 MH/s 左右，这正是这台机器的额定能力。

它显示的其他数据还有挖矿时长、风扇转速和网络数据。

## 9. 在矿池上查看挖矿统计

矿机设置好并开始工作、本地统计也确认无误后，你可以到矿池的统计页面，从矿池的角度查看 Jasminer 的表现。

在你的账户中，选择“ETC”作为要查看的网络，然后进入“Workers”链接查看 Jasminer 的统计数据。

![](./8.png)

在下一个界面中，你会看到矿工的算力，下方是一个显示矿工名及其统计数据的区域。

![](./9.png)

向下滚动，你会看到一张显示算力总和随时间变化的图表。

## 10. 恭喜！

现在，你的 Jasminer X16-Q 高通量静音服务器已经全部设置好并开始工作，恭喜你成为一名 ETC 矿工！

![](./10.png)

进入 F2pool 账户的“Revenue”部分，你会看到以 ETC 计的累计奖励，以及管理资金的工具。

挖矿愉快！

---

**感谢阅读本文！**

想了解更多关于 Jasminer 的信息，请访问：https://jasminer.com

想了解更多关于 F2pool 的信息，请访问：https://www.f2pool.com/

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
