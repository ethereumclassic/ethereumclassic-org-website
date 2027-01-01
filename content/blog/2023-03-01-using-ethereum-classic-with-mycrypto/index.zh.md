---
title: "在 MyCrypto 中使用 Ethereum Classic"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=o4n6pqRyA1c}

---

MyCrypto 是一款特别的钱包应用，它提供多种服务，甚至可以连接其他钱包。

本文将介绍如何把 MyCrypto 连接到 Ethereum Classic（ETC）网络、查看钱包信息、显示私钥、查看交易、向其他地址发送 ETC、创建新地址，以及在不连接私钥的情况下只查看地址信息。 

## 1. 下载 MyCrypto

第一步是把 MyCrypto 下载到电脑上，下载地址：

https://mycrypto.com/

然后打开它。

![下载 MyCrypto。](./2.png)

## 2. 把默认网络切换为 Ethereum Classic

MyCrypto 的默认网络是 Ethereum。要用它操作 ETC，需要切换网络。步骤如下：

1. 点击左侧菜单底部的“Change Network”。
2. 同一菜单中会出现网络列表，可以看到当前选中的是 Ethereum。
3. 点击 Ethereum Classic。
4. 这时左侧菜单底部会显示 ETC 已成为默认链。

![把默认网络切换为 ETC。](./3.png)

## 3. 查看钱包信息

要查看 ETC 钱包的信息，需要点击相应按钮，连接你使用的钱包类型（Ledger、Trezor、Parity Signer、原始私钥、keystore 文件或助记词）。

无论连接哪种类型的钱包，进入的都是同一个默认页面。

要查看任一地址的钱包信息，点击顶部菜单中的“Wallet Info”按钮即可。

![地址信息。](./4.png)

## 4. 显示私钥

要显示你任一 ETC 地址的私钥，无论使用哪种钱包，先选择钱包类型，再连接你要使用的地址。

然后点击“Wallet Info”。

你会看到有一个字段显示该地址被隐藏的私钥。点击字段右侧的眼睛图标，就能显示该地址的私钥。

下方还会显示该地址的二维码。

![你的地址的私钥。](./5.png)

## 5. 查看交易

要查看你用 MyCrypto 发起的最近交易，先选择要使用的钱包类型，再连接要查看交易的地址。

在下一个页面，点击顶部菜单中的“Recent Transactions”按钮。

接下来的页面会显示该地址的最近交易。

![交易列表。](./6.png)

## 6. 向其他地址发送 ETC

要向其他地址发送 ETC，先选择要使用的钱包类型，然后点击顶部菜单中的“Send Ether & Tokens”按钮。

在下一个页面，把收款地址粘贴到“To Address”字段，并填写要发送的数量。

然后点击“Send Transaction”。 

下一步需要核对交易详情。确认无误后点击“Send”。

![发送 ETC。](./7.png)

在下一个页面，MyCrypto 会显示一条包含交易信息的消息，并提供链接，供你核实或查看已发送的交易。 

![交易已发送。](./8.png)

## 7. 用 keystore 文件创建更多地址

在 MyCrypto 中，你可以用自己使用的钱包类型（例如 Ledger、Trezor、Parity Signer、keystore 文件或助记词）创建更多地址。用 Ledger、Trezor 或 Parity Signer 创建更多地址，请按照各产品的说明操作。用 keystore 文件创建新钱包，步骤如下：

1. 在左侧菜单中选择“Create New Wallet”。
2. 在下一个页面选择“Generate a Wallet”。
3. 下一步选择“Generate a Keystore File”。

![创建更多地址。](./9.png)

4. 在下一个页面，MyCrypto 会要求你为这个 keystore 文件设置一个 12 位的密码（务必把密码记在安全的地方，没有它就无法访问你的地址）。
5. 下一步，准备好后点击“Download Keystore File”。
6. 接下来把文件保存到电脑上，点击“Save”。

现在你的电脑上就有了一个新的 keystore 文件，里面是一个新地址。

![keystore 文件已保存。](./10.png)

### 附带的纸钱包

MyCrypto 还会自动创建并显示一个与 keystore 文件关联的纸钱包，供你选用。如果你想把这个地址当作纸钱包使用，点击“Save Paper Wallet”。

下一步，像之前保存 keystore 文件那样，把纸钱包保存到电脑上。

如果你不想为这个地址保存纸钱包，只用 keystore 文件，可以直接关掉这个页面，继续使用 MyCrypto。

![纸钱包。](./11.png)

## 8. 生成新的助记词

和用 keystore 文件创建新地址一样，你也可以用助记词（也叫秘密口令）创建更多地址。

生成新的 12 个单词助记词，步骤如下：

1. 在左侧菜单中选择“Create New Wallet”。
2. 在下一个页面选择“Generate a Wallet”。
3. 下一步选择“Generate a Mnemonic Phrase”。

![新的助记词。](./12.png)

4. 在下一个页面，MyCrypto 会显示你新的 12 个单词助记词。把它抄下来，完成初始设置后存放在安全的地方，因为这是控制和恢复你的地址的唯一方式。点击“Confirm Phrase”。
5. 在下一个页面，在表单中按正确顺序选择单词，确认你已经正确抄写。
6. 完成后点击“Confirm Phrase”。

![助记词已确认。](./13.png)

## 9. 不使用私钥，只查看地址

如果只想查看地址的资产、余额等简单信息，可以不使用私钥。

要在不使用私钥的情况下只查看地址，进入 MyCrypto 左侧菜单中的“View & Send”。

然后输入要查看的地址，点击“View Address”。

下一个页面会显示该地址的信息。

![只查看地址。](./14.png)

---

**感谢阅读本文！**

在 MyCrypto 中使用 ETC，请访问：https://mycrypto.com

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
