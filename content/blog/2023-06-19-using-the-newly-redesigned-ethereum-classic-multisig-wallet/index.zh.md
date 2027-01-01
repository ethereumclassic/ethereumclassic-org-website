---
title: "使用全新改版的 Catacomb ETC 钱包"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=I6yS8SR_P6E}

---

2022 年 11 月，ETC Cooperative [推出](/blog/2022-11-11-the-ethereum-classic-safe-multisignature-wallet-explained/)了 Ethereum Classic Safe 多签钱包，如今它已更名为“Catacomb ETC Wallet”，并经过了全面改版。

在这篇文章中，我们将展示新的用户界面，并讲解如何在 Ethereum Classic 网络上创建一个新的 ETC 多签钱包。

在接下来的几篇文章中，我们将讲解如何使用多签钱包，以及如何把钱包导出和导入到这个应用中。

请按照以下步骤创建一个新的 Catacomb 多签钱包。

## 1. 打开 Catacomb ETC Wallet

第一步是访问 Catacomb ETC Wallet，地址是：https://multisig.etccooperative.org

## 2. 设置网络

进入首页后，你需要设置要使用的网络。为此，点击右上角的下拉菜单来选择网络。

![](./1.png)

## 3. 选择“Classic”

打开下拉菜单后，你会看到“Classic”和“Mordor”两个选项。

Classic 是 ETC 主网，也就是主区块链，Mordor 则是供开发者使用的测试网。在我们的例子中，要在 ETC 区块链上部署 ETC 多签钱包，所以选择“Classic”。

![](./2.png)

## 4. 连接钱包

下一步，我们要把一个钱包连接到 Catacomb ETC Wallet，为此请点击右上角网络下拉菜单旁边的红色“connect wallet”下拉菜单。

![](./3.png)

## 5. 点击“Connect”

下一步会出现一个写着“Connect”的按钮。点击它。

![](./4.png)

## 6. 选择要使用的钱包

下一步会出现一个包含多个选项的菜单。本例中我们连接 MetaMask 钱包，但你可以使用菜单中的任何一个选项。

![](./5.png)

## 7. 登录 MetaMask（你也可以使用自己选择的钱包）

下一步，MetaMask 会自动打开，我们需要登录。

![](./6.png)

## 8. 选择要使用的地址

下一步，MetaMask 会询问我们要连接哪个 ETC 钱包。我们只有一个，所以选中它，然后在 MetaMask 上点击“Next”。

![](./7.png)

## 9. 点击“Connect”

现在 MetaMask 已准备好与 Catacomb ETC Wallet 连接，点击“Connect”按钮。

![](./8.png)

## 10. 创建新的多签钱包

我们已经选好了要部署新 ETC 多签钱包的 ETC 区块链，也选好了要使用的钱包，现在可以开始创建新的多签钱包了。

点击“Create new Safe”。

![](./9.png)

## 11. 为新多签钱包命名的输入框

下一步，ETC 多签会提供一个为这个钱包命名的输入框。

![](./10.png)

## 12. 输入名称

输入一个名称。我们用的是“DBA - Multisig”，你可以使用最适合自己用途的名称。然后点击“Next”。

![](./11.png)

## 13. 输入新多签钱包的所有者

下一步，Catacomb ETC Wallet 会要求你输入这个钱包的所有所有者。我们通过“Add new owner”链接添加了三位控制这个钱包的人：Donald、Bob 和 Alice。

然后，你需要输入 Donald、Bob 和 Alice 各自控制的 ETC 地址，这些地址将用于为这个多签钱包签署交易。

最后，你需要设置阈值，也就是在这个多签钱包中签署交易需要多少个签名。例如，你可以选择 3 选 1、3 选 2 或 3 选 3。

本例中我们选择了 3 选 2。这意味着至少需要 2 个人签名，才能发送交易、转出这个钱包里的资金。

继续操作，请点击“Next”。

![](./12.png)

## 14. 检查你的设置

下一步，Catacomb ETC Wallet 会请你检查自己的设置，并显示部署钱包的预估网络手续费。

如果一切无误，点击“Next”，在 ETC 网络上部署你的新多签钱包。

![](./13.png)

## 15. 多签钱包地址已生成，确认创建钱包

下一步，你会注意到新钱包的地址已经生成。从现在起，使用这个多签钱包收发 ETC 时都要用这个地址。不要使用为签名人提供的那些地址。那些地址只用来签署交易，不用来收发资金。

现在，Catacomb ETC Wallet 会再次调用你的钱包，把交易和智能合约发送到 ETC 区块链。

我们的 MetaMask 钱包弹出后，我们点击“Confirm”继续。

![](./14.png)

## 16. 查看状态并等待

在下一个界面中，Catacomb ETC Wallet 会显示新多签钱包的部署状态，这个钱包是 ETC 网络上的一个智能合约。

你需要等待几分钟，让智能合约部署到 ETC 区块链上，并让 Catacomb ETC Wallet 应用与它关联。

![](./15.png)

## 17. 等待处理，不要关闭窗口

过一会儿，你会看到进入了“processing”步骤。你仍需要再等一会儿才能继续。不要关闭窗口。

![](./16.png)

## 18. 多签钱包处理完毕，回到首页查看

几分钟后，Catacomb ETC Wallet 应用会告诉你可以开始使用新的多签钱包了，但它还需要再过一段时间才能完全可用。

这段时间里，我们回到首页查看钱包是否已经出现。

![](./17.png)

## 19. 多签钱包创建成功！

现在，在 Catacomb ETC Wallet 应用的首页上，可以看到我们的钱包已经创建好了。

![](./18.png)

在下一篇文章中，我们将讲解如何使用我们创建的 Catacomb ETC Wallet！

---

**感谢阅读本文！**

*ETC Cooperative 感谢 Safe 团队对多签钱包的重新设计。*

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
