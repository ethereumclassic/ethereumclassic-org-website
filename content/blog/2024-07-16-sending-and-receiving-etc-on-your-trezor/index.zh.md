---
title: "在 Trezor 上发送和接收 ETC"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=yReHZjsd2jI}

---

本文介绍如何在 Trezor Safe 3 上发送和接收 Ethereum Classic（ETC）。

我们会先说明需要用到哪些 Trezor 组件，再讲解发送和接收 ETC 的步骤。

在合适的地方，我们会同时展示 Trezor Safe 3 和电脑上对应的操作。

## Trezor 的硬件和软件组件

![](./0.png)

Trezor Safe 3 是一款硬件钱包，所以要在 Trezor 上发送或接收 ETC，你需要准备好硬件设备，并在电脑上安装应用，具体可参考我们的文章[《在 Trezor 上使用 Ethereum Classic》](/blog/2024-03-27-using-ethereum-classic-with-trezor/)。

下面分两部分，先讲如何接收 ETC，再讲如何发送 ETC，两者都使用 Trezor Safe 3。

## 接收 ETC

### 1. 打开 Trezor Suite 并连接 Trezor Safe 3

![](./1.png)

在 Trezor Safe 3 上接收 ETC 的第一步，是在电脑上打开 Trezor Suite 应用，并把 Trezor 设备连接到电脑。

连接后，在设备上输入 PIN 码，使其与电脑上的应用关联。

### 2. 选择标准钱包

![](./2.png)

在设备上输入 PIN 码后，电脑上的 Trezor Suite 应用会让你选择要使用的钱包类型。本例中我们选择了“Standard wallet”（标准钱包），这也是我们在这一系列教程中一直使用的选项。

### 3. 选择 Ethereum Classic 资产

![](./3.png)

接下来，电脑上的 Trezor Suite 应用会显示钱包首页，列出你已添加的资产。

要在 Trezor 上接收 ETC，请在左侧竖向菜单中选择“Ethereum Classic”，或点击下方资产区域中的 Ethereum Classic 方框。

### 4. 获取 ETC 地址

![](./4.png)

在下一个界面中，点击页面底部的“Receive ETC”按钮，Trezor Suite 就会显示你的 ETC 地址。

弹出窗口询问是否通过 ETC 网络接收 ETC 时，点击“Confirm”按钮。

### 5. 显示完整地址

![](./5.png)

在下一个界面中，Trezor Suite 只会显示地址的一部分，因为地址需要在 Trezor 硬件钱包上确认。

此时点击“Show full address”按钮，然后转到 Trezor 设备上操作。

### 6. 确认并复制地址

![](./6.png)

你需要在 Trezor Safe 3 设备上输入 PIN 码，才能在电脑上的 Trezor Suite 应用中解锁该地址。

输入 PIN 码后，设备和电脑上都会显示完整地址。如果两者一致，地址就确认无误，你可以复制它，用来接收第三方或其他钱包转来的 ETC。

## 发送 ETC

### 1. 准备好 Trezor Suite 和 Trezor Safe 3

![](./7.png)

从 Trezor Safe 3 发送 ETC 的第一步，是在电脑上打开 Trezor Suite 应用，并把 Trezor 设备连接到电脑。

连接后，在设备上输入 PIN 码，使其与电脑上的应用关联。

### 2. 选择标准钱包

![](./8.png)

在设备上输入 PIN 码后，电脑上的 Trezor Suite 应用会让你选择要使用的钱包类型。本例中我们选择了“Standard wallet”（标准钱包），这也是我们在这一系列教程中一直使用的选项。

### 3. 选择 Ethereum Classic 资产

![](./9.png)

接下来，电脑上的 Trezor Suite 应用会显示钱包首页，列出你已添加的资产。

要从 Trezor 发送 ETC，请在左侧竖向菜单中选择“Ethereum Classic”，或点击下方资产区域中的 Ethereum Classic 方框。

### 4. 准备发送 ETC 的交易

![](./10.png)

在下一个界面中，你会看到钱包的 ETC 主页。要准备一笔发送 ETC 的交易，请点击右上角的“Send”按钮。

然后在下一个界面中输入收款地址和发送金额，选择这笔交易使用普通还是自定义的 gas 费用档位，再点击“Review & Send”按钮。

### 5. 检查交易

![](./11.png)

接着会弹出一个窗口，显示交易详情供你检查。

不过，由于你使用的是硬件钱包，还需要转到硬件钱包上确认这笔交易。

### 6. 在 Trezor Safe 3 设备上确认交易

![](./12.png)

Trezor Safe 3 设备的屏幕上会显示收款地址。如果地址正确，请按“CONTINUE”。

在下一个界面中，你可以核对所选的金额和 gas 费用。

如果一切无误，请按屏幕提示同时按下设备上的两个按钮，然后回到电脑上的 Trezor Suite 应用。

### 7. 发送 ETC

![](./13.png)

回到电脑上的 Trezor Suite 应用后，你会看到这笔交易已经由 Trezor Safe 3 设备确认并签名，可以发送了。

要发送 ETC，请点击“Send”按钮。

---

**感谢阅读本文！**

想进一步了解 ETC，请访问：https://ethereumclassic.org
