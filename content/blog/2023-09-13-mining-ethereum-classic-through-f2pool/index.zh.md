---
title: "通过 F2Pool 挖 Ethereum Classic"
translation: machine
---

---
**你可以在这里收听或观看本期视频：**

::video{provider=youtube id=EBRL33Kfgi8}

---

![ETC 矿池排名。](./11.png)

F2Pool 是 Ethereum Classic（ETC）上最大的矿池，也是 Bitcoin（BTC）上的第三大矿池。

因此，我们认为有必要制作这份指南，讲解如何通过这个矿池开始挖 ETC。

在这篇文章中，我们会讲解入门的第一步，如何配置矿机指向 F2Pool 来开始挖 ETC，以及如何查看挖矿统计数据。

## 1. 确保你有合适的挖矿设备

![](./12.png)

我们一直在用 ASIC 矿机来制作这些挖 ETC 的指南。在这个竞争激烈的市场中，ASIC 是保持领先最有竞争力的设备。

目前我们介绍的三个矿机品牌是 Bitmain 的 [Antminer](https://shop.bitmain.com/product/detail?pid=00020230318213033303FiTP3CK3062C)、[iPollo](https://ipollo.com/products/ipollo-v1-mini-classic-plus-wifi-version)，很快我们还会推出 [Jasminer](http://jasminer.com) ETC 矿机的指南。

这份指南我们选用的是 iPollo V1 Mini SE Plus。

这台机器使用 ETCHash 挖矿算法，算力为 280 MH/s，可以通过 WiFi 连接进行配置。

接下来我们将讲解如何设置 iPollo，通过 F2Pool 挖矿。

## 2. 准备一个 ETC 账户

![](./13.png)

要通过 F2Pool 挖矿，你需要一个 ETC 地址，以便矿池把收益发给你。

只要余额达到 0.1 ETC 或以上，F2Pool 每天都会向矿工付款。

[我们介绍过的](/blog/2023-07-12-list-of-wallets-that-support-ethereum-classic/)支持 ETC 的钱包有：

- MetaMask 
- Trust Wallet 
- Ledger Nano S 
- MyCrypto
- MyEtherWallet
- Exodus

这份指南中，我们选用自己的 MetaMask 钱包，并使用其中的地址。

## 3. 在 F2Pool 开户

![](./14.png)

下一步是在 F2Pool 开一个账户。

为此请访问：

https://f2pool.com/user/signup

创建账户的过程不需要验证住址或身份，但在安全方面非常严格。

我们需要输入邮箱并验证，然后开通账户，之后还要通过邮件接收更多验证码。我们还得输入手机号码，并通过手机验证更多信息。最后，他们还要求我们开启双重身份验证。

## 4. 把 ETC 地址添加到 F2Pool

![](./15.png)

账户开通后，正如前面所说，你需要把 ETC 地址添加到 F2Pool 个人资料中，这样矿池才能付款给你。

为此，首先在屏幕右上角的币种下拉菜单中选择 ETC，作为你要挖的币。

然后点击你的用户名，选择“Account Settings”。

在下一个页面中，你会看到你的用户名，右侧有一个“Payout Settings”链接。点击它。

在下一个页面中，点击“+ Add ETC Address”，在那里添加你的地址。

然后点击“OK”。

## 5. 在矿机中填入 F2Pool 设置并开始挖矿

![](./16.png)

F2Pool 账户已经创建好了，下一步是配置矿机，开始通过这个矿池挖 ETC。

你需要的[数据](https://f2pool.io/mining/guides/how-to-mine-ethereum-classic/)如下：

**矿池网址：** stratum+tcp://etc.f2pool.com:8118

**用户和矿工名：** accountName.workerName

**密码：** 自行设定

为了配置 iPollo，我们进入 iPollo 界面左侧菜单的“Configuration”标签页，选择“ETCHASH”作为挖矿算法。

然后，我们填入矿池网址、矿工名，以及我们自己设定的密码“123”。

我们的矿工名是“donald1968.11”，因为“donald1968”是我们在 F2Pool 上的账户 ID，“11”只是我们用来标识这台机器的任意数字。

点击下方的“Save & Apply”即可开始挖矿。

## 6. 查看挖矿统计数据

![](./17.png)

F2Pool 账户和 ASIC 矿机都已配置并连接好，挖矿也已开始，接下来需要等几分钟，让它们通信和同步，并把工作量从矿机传到矿池。

过一段时间后，你会在矿机仪表盘上看到指向 F2Pool 的算力逐渐上升，工作量开始传给矿池。

比如在我们这里，从图中可以看到，分配给 F2Pool 的算力超过了 435 MH/s（我们不知道为什么这款产品能持续产生这么高的算力，按照厂商的规格，它的算力应该是 280 MH/s）。

![](./18.png)

再次进入你在 F2Pool 上的账户，你应该能看到 ETC 仪表盘。点击“worker”标签页，算力图表中应该会反映出工作量，下方也会列出你的矿工。

![](./19.png)

点击“Revenue”标签页，你会看到财务统计数据，包括“Total Income”（总收入）、“Total Payout”（总支付）、“Yesterday’s Revenue”（昨日收益）和“Today’s Estimated Revenue”（今日预估收益）这几项指标。

随着时间推移，你会在这里看到自己的收益。只要可提现余额达到最低 0.1 ETC，你就可以随时提取 ETC 余额。

–--

祝你挖 ETC 愉快！

---

**感谢阅读本文！**

想进一步了解 ETC，请访问：https://ethereumclassic.org
