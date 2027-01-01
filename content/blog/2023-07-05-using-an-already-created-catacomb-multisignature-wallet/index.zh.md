---
title: "使用已创建的 Catacomb ETC 多签钱包"
translation: machine
---

---
**你可以在这里收听或观看本节视频：**

::video{provider=youtube id=y1lnzzAgaV0}

---

Catacomb ETC Wallet 是 Ethereum Classic（ETC）上的多签钱包 DApp。在上一篇介绍它的文章中，我们讲解了如何设置多签钱包：把你的非托管钱包连接到这个 DApp，添加多个签名人，并设定发送交易所需的确认数。

上一篇文章可通过以下链接阅读：

https://ethereumclassic.org/blog/2023-06-19-using-the-newly-redesigned-ethereum-classic-multisig-wallet

本文将讲解如何在 Catacomb 上使用已有的多签钱包、如何发送交易，以及如何用第二个签名来签署和确认交易。

## 导出 Catacomb ETC 钱包

1. 在上一篇文章中，我们用 Donald、Bob 和 Alice 三个地址创建了一个多签钱包，只要 3 个签名中有 2 个授权，就能转移资金。这个钱包可以导出为文件，用于保存、在其他应用中使用，或发给其他签名人。操作方法是打开 multisig.etccooperative.org，并按之前介绍的方法连接钱包。

![](./1.png)

2. 然后点击屏幕左下角的“Export”按钮导出钱包。

![](./2.png)

3. 下一步，Catacomb 会把你的多签钱包转换成 JSON 文件（一种用于机器之间通信的格式），并下载到你的电脑上。

![](./3.png)

4. 文件在下载文件夹中的样子如本节配图所示，文件名格式为“safe-yyyy-mm-dd.json”。

![](./4.png)

## 导入 Catacomb ETC 钱包

1. 要把 Catacomb 钱包导入应用，打开 multisig.etccooperative.org，点击屏幕左下角写着“Import”的按钮。

![](./5.png)

2. 在下一个界面会弹出一个窗口，你可以把 Catacomb 钱包的 JSON 文件拖进去，也可以点击“choose a file”从电脑中选择文件。

![](./6.png)

3. 如果点击了“choose a file”，就进入存放 Catacomb 钱包的文件夹并选中它，然后点击“Open”上传。

![](./7.png)

4. 下一步会出现一个弹窗。点击“Import”导入 Catacomb 钱包。

![](./8.png)

5. 现在回到 Catacomb ETC Wallet 首页，就能在左侧栏看到刚导入的多签钱包。

![](./9.png)

## 打开 Catacomb ETC 钱包

1. 在应用中看到 Catacomb 多签钱包后，点击它打开。

![](./10.png)

2. 在下一个界面，你会看到钱包首页，包括概览、交易队列（如有）、已连接的两个标准 DApp，以及一块留给你今后连接更多应用的区域。左侧还有钱包菜单。接下来几节我们逐项介绍。

![](./11.png)

## 查看资产

1. 要查看 Catacomb 钱包里有哪些资产，点击菜单中的“Assets”。

![](./12.png)

2. 在下一个界面，你会看到这个多签钱包下的资产。本例中我们有 2.35 ETC。

![](./13.png)

## 查看交易

要查看交易记录，点击“Transactions”按钮。本例中只有一笔交易，也就是上一节看到的、为这次演示收到的 2.35 ETC。

![](./14.png)

## 查看地址簿

要查看这个 Catacomb 钱包的地址簿，点击“Address book”。这里会显示多签钱包的地址、与之关联的地址，以及你为方便起见添加的其他常用地址。

![](./15.png)

## 查看应用

你可以把应用连接到 Catacomb 钱包。要查看可用的或已连接的应用，点击左侧菜单中的“Apps”链接。默认应用是“Drain account”和“WalletConnect”。

![](./16.png)

## 查看设置

1. 要查看或修改 Catacomb 钱包的设置，点击左侧菜单中的“Settings”。在这里可以管理钱包的多个方面，比如更改或添加所有者、外观、模块、支出限额等。例如，如果想修改所需确认数，就在“Required confirmations”部分点击“Change”。

![](./17.png)

2. 在下一个界面，弹窗左上角有一个下拉菜单，可以在这里修改这个 Catacomb 钱包所需的签名确认数。

![](./18.png)

## 发送多签交易

1. 要发送多签交易，点击左侧菜单顶部的“New transaction”链接。

![](./19.png)

2. 会弹出一个窗口，有“Send tokens”和“Send NFTs”两个选项。点击“Send tokens”。

![](./20.png)

3. 下一步，填写收款人、要发送的资产和金额。本例中我们把“Max”金额发送到 Donald 的地址。然后点击“Next”。

![](./21.png)

4. 下一步，Catacomb 会显示交易数据供你核对。如果一切无误，点击“Submit”。

![](./22.png)

5. 现在 Catacomb 会把交易转给你已连接的钱包，让你用私钥签名。本例中我们连接的是 MetaMask 钱包，所以它打开了相应的签名界面。点击“Sign”，把交易发送到 ETC 区块链。

![](./23.png)

6. 几秒钟后，Catacomb 会在队列中显示你刚发送、等待第二次确认的交易。可以看到上面写着“1/2”，表示两个签名中已有一个签署了这笔交易。点击这笔待处理交易查看详情。

![](./24.png)

7. 在下一个界面，你会看到所发送交易的数据，显示它正在等待确认。现在需要另一位签名人打开他们的 Catacomb 进行确认。下一节会介绍这一步。

![](./25.png)

## 用第二个签名确认交易

1. 要用第二个签名确认交易，另一个人（本例中是 Bob）需要打开 multisig.etccooperative.org，按之前的方法把自己的钱包连接到 Catacomb，再按之前的方法导入钱包的 JSON 文件，或者直接添加钱包地址。

![](./26.png)

2. 导入 Catacomb 钱包后，Bob 打开它，就会在队列中看到上一节创建的那笔待处理交易。Bob 需要点击它查看详情。

![](./27.png)

3. 在 Bob 的 Catacomb 中打开这笔交易后，他会看到交易数据和“Confirm”选项。要加上自己的签名让交易得以执行，他需要点击“Confirm”。

![](./28.png)

4. 下一步会打开一个弹窗，Bob 需要点击“Submit”提交签名。注意，为这笔交易添加签名需要花费 gas 费。

![](./29.png)

5. 下一步，Bob 已连接的钱包（本例中同样是 MetaMask）会打开，显示要发送到 ETC 区块链的交易数据。Bob 点击“Confirm”按钮确认。

![](./30.png)

6. 几秒钟后，由于已收到所需的两个签名，Catacomb 会显示交易已在 ETC 网络上执行。这个状态会显示在该钱包所有签名人的 Catacomb 钱包中。

![](./31.png)

---

**感谢阅读本文！**

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
