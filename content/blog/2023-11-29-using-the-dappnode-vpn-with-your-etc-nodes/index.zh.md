---
title: "通过 DappNode VPN 访问你的 ETC 节点"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=owicpaMmutg}

---

![](./0.png)

DappNode 硬件节点是一种让用户在家中或办公室运行节点的设备。

Ethereum Classic（ETC）核心开发团队在 DappNode 的 DappStore 中维护着 ETC 客户端软件包，用户启用后即可运行 ETC 主网和测试网节点。

DappNode 产品的功能之一，是允许用户通过 VPN 连接，从全球任何远程地点访问自己的 ETC 节点。

在本文中，我们将介绍如何使用 WireGuard VPN 协议从远程地点连接到你的 DappNode 实例。

如果你还没有 DappNode，并希望购买一台来运行 ETC 节点，请参照我们就此主题撰写的文章中的说明：

如何使用 DappNode 运行 Ethereum Classic 节点

在下面几节中，我们将介绍如何使用 DappNode VPN 服务连接到你的 DappNode。

## 1. 在本地 WiFi 网络中连接到你的 DappNode

![](./1.png)

如果你已经购买并设置好 DappNode 来运行 ETC 节点，请再次连接到它的 WiFi 网络，然后在浏览器中输入“my.dappnode”来访问它。DappNode 用户界面（UI）打开后，你会看到 DappNode 仪表盘，以及正在运行的 ETC 节点。

## 2. 进入菜单中的 VPN 标签页并选择 WireGuard 选项

![](./2.png)

要通过 VPN 从世界任何地方远程连接到你的 DappNode，请进入 VPN 标签页，然后选择“WireGuard”选项。这是 DappNode 推荐的协议。DappNode 团队自己运营着 VPN 服务器，供用户连接到他们的本地节点。

## 3. 打开 WireGuard 连接文档

![](./3.png)

在 DappNode UI 的 WireGuard VPN 界面中，点击“How to connect to your Dappnode VPN”链接。在那里，你会看到与 DappNode WireGuard VPN 服务相关的全部文档。

## 4. 点击 WireGuard 网站链接

![](./4.png)

进入文档后，向下滚动到第 2 节，点击指向 WireGuard 网站的链接。

## 5. 点击适用于你操作系统的 WireGuard 客户端

![](./5.png)

在 WireGuard 网站上，你会看到适用于不同操作系统的所有客户端下载选项。点击与你的操作系统对应的选项，在电脑上安装 WireGuard 客户端。我们使用的是 macOS 安装选项。

## 6. 下载 WireGuard 客户端

![](./6.png)

如果你的操作系统需要通过 App Store、Google Play 或其他软件仓库安装，请从那里把 WireGuard 客户端安装到你的电脑上。我们是从 Apple App Store 下载并安装 WireGuard 的。

## 7. 在电脑上打开 WireGuard 客户端

![](./7.png)

下载并安装完成后，在电脑上打开 WireGuard 应用。

## 8. 在 WireGuard 客户端中添加新隧道

![](./8.png)

打开后，根据操作系统的不同，你会在桌面屏幕的上方或下方看到 WireGuard 图标。点击它并选择“Manage Tunnels”。接着，你会看到用于管理隧道的 WireGuard 窗口。点击窗口上的“+”按钮，或者能让你添加隧道的选项，但不要点击“Import tunnel(s) from file”按钮。

## 9. 查看 WireGuard 新隧道表单

![](./9.png)

下一步，你会看到新隧道表单。你需要在其中输入本地 DappNode 的 WireGuard 凭证和这条隧道的名称，不过首先，我们要在下一节中从 DappNode 获取凭证。

## 10. 从 DappNode 获取 WireGuard 链接凭证

![](./10.png)

要获取 VPN 凭证，请回到 DappNode UI，再次进入 VPN 标签页的 WireGuard 子页面，点击“Get link”按钮。

## 11. 复制 DappNode 的 VPN 凭证

![](./11.png)

凭证区域打开后，复制其中的文本，然后回到 WireGuard 新通道表单。

## 12. 在 WireGuard 中粘贴凭证并为通道命名

![](./12.png)

在 WireGuard 表单中，删除原有的所有文本，粘贴 DappNode 的新凭证。同时，在表单上方的字段中为这个通道命名，然后点击“Save”。我们把通道命名为“dappnode_admin”并粘贴了凭证，不过出于安全考虑，本例中我们对通道数据做了模糊处理。

## 13. 激活通道

![](./13.png)

下一步，WireGuard 客户端会显示你新建好的通道。现在，你需要点击“Activate”按钮，让新的 VPN 连接生效。

## 14. 远程连接到 DappNode 上的 ETC 节点

![](./14.png)

在电脑上激活新通道后，需要等待几分钟，让信息传播到相应的服务器和客户端。然后，你就可以远程连接到你的 DappNode 了！！例如，在本节的图片中，你会看到我们屏幕上的 WireGuard 客户端图标现在变成了亮白色，我们正从远程地点（我的手机热点）连接到本地网络。从现在起，你可以在世界任何地方使用任意 WiFi 连接，只要在电脑上打开 WireGuard 客户端并激活 DappNode 隧道，就能连接到你的 DappNode！！

---

**感谢阅读本文！**

想进一步了解 ETC，请访问：https://ethereumclassic.org
