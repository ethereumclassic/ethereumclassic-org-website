---
title: "使用 Antminer E9 Pro 在 Antpool 挖 ETC"
translation: machine
---

---
**你可以在这里收听或观看本期视频：**

::video{provider=youtube id=K3xokypGLnM}

---

在上一篇关于用 Antminer E9 Pro 通过 Antpool 挖 Ethereum Classic（ETC）的文章中，我们发布了 5 个视频，讲解开箱、连接、设置、查看统计数据以及如何开始挖矿的流程。

这篇文章会把同样的步骤再走一遍，只是改成文字形式，因为世界各地有很多矿工更喜欢看文字版的指南。

这是我们上一篇文章的链接：

https://ethereumclassic.org/blog/2023-06-07-mining-ethereum-classic-with-an-antminer-e9-pro-through-antpool 

接下来我们将逐一讲解上面提到的流程。

## 1. Antminer E9 Pro 开箱

![](./1.png)

打开 Antminer E9 Pro 的包装，你会看到一台大机器，深 22 英寸、宽 8 英寸、高 12 英寸（换算成厘米是深 56 cm x 宽 20 cm x 高 31 cm）。

它有一个以太网口，用来连接本地路由器，但不附带网线，所以你需要自己准备一根。

这台矿机需要 3000 瓦的功率，工作电压为 220 到 240 伏。如果你所在地的电压不同，就需要一台带两个 220/240 插座的变压器。

上面说两个插座，是因为 E9 Pro 矿机使用两个电源，一个给风扇供电，一个给算力板供电。不过机器不附带电源线，所以你也需要另外购买。

如果你在家里或办公室挖矿，有普通的空调，或者温度在 75º F（约 24º C）左右，机器就能正常运行。

## 2. 连接

![](./2.png)

Antminer E9 Pro 的风扇噪音很大，所以如果你在家里或办公室挖矿，一定要把它放在隔离的地方！

连接这台 ASIC 矿机时，首先拿出两根电源线，插到机器上的两个插口。然后把两根线的另一端插到变压器（如果你用的话）、多孔插线板或墙上的插座。

第二步，把网线插到矿机的网口，另一端插到本地 WiFi 路由器上，让矿机连上路由器。

如果你使用变压器或多孔插线板，就把它们插到墙上的插座。

给矿机接通电源，或者打开变压器后，机器会立即启动。

你会注意到副风扇先转起来，过一会儿主风扇才会启动。

## 3. 用本地电脑进行设置

![](./3.png)

要把 Antminer E9 Pro 和你的电脑连起来进行管理，两台机器必须连接到同一个 WiFi 路由器。

打开浏览器，输入网址 192.168.0.210，就能进入 Antminer 界面。这是矿机在本地网络中的地址。

界面会立即要求你输入用户 ID 和密码。默认都是“root”，输入后就能打开界面。

进入用户界面后，出于安全考虑，你需要修改密码。为此，进入左侧菜单的“System”标签页，在那里修改密码。

下一步是配置矿机，把它指向 Antminer 矿池。为此我们要进入“Settings”部分，不过要先在下一节中从 Antpool 获取配置信息。

## 4. 开始挖矿：连接 Antpool

![](./4.png)

要从 Antpool 获取配置信息，把矿机连接到这个矿池，你需要访问 https://antpool.com 并注册。

进入账户后，打开右上角的下拉菜单，点击 Ethereum Classic，选择“ETC”作为你要挖的矿池。

在 ETC 挖矿页面，你会看到下面列出的三个矿池地址：

stratum+tcp://stratum-etc.antpool.com:8008
stratum+tcp://stratum-etc.antpool.com:443
stratum+tcp://stratum-etc.antpool.com:25

你需要复制每个地址，粘贴到 Antpool 界面中对应的位置。为此，再次打开 Antpool 应用，进入“Settings”。

![](./5.png)

在 Antminer 界面的设置页面，你会看到用于填写三个 Antpool 挖矿网址的表单：Pool 1、Pool 2 和 Pool 3。

在“Mining Address”栏中，逐一填入 Antpool 给你的挖矿网址。

在“Miner Name”栏中，为这台正在配置的矿机起个名字，填入你的 Antpool 账户 ID，后面加一个点，再加上你给这台机器编的号码。

比如我把它命名为“ETCPOW.11”，其中 ETCPOW 是我在 Antpool 上的账户 ID，11 是我给这台矿机编的号码。

在“Password”栏中填入 123 就行，这是这类系统常用的密码。

所有栏目都填好后，点击“Save”。

现在你就可以查看显示挖矿统计数据的仪表盘了。

## 5. 查看矿机统计数据

![](./6.png)

需要注意的是，开始挖矿后要等几分钟，Antminer 和 Antpool 的仪表盘上才会开始显示统计数据。

再次进入 Antminer 仪表盘，你会看到“Real time hashrate”（实时算力）、“Network status”（网络状态）、“Fan speed”（风扇转速）和“Miner temperature”（矿机温度）这几项指标，它们都应该显示为“Normal”。

下方会显示全网算力图表，左侧则是你这台 Antminer 的算力。如果在 3,600 到 4,000 MH/s 之间，就属于正常范围，因为这台机器的目标算力是 3,680 MH/s。

在页面底部，你应该能看到矿机有两块算力板，每块的理论算力为 1,850 MH/s。

进入“Pool”部分，你应该能看到矿池正在接受你的工作量。要确认这一点，看看“Accepted”一栏下是否有被 Antpool 接受的工作数量。如果有，说明你的机器运行正常，并已连接到矿池。

![](./7.png)

进入你在 Antpool 上的账户，你会看到一个与矿机上相对应的仪表盘。

在账户中，你会看到一张图表，显示矿池正在接收你的工作量，还有你的算力统计数据。

进入“Dashboard”标签页，你可以看到你的矿工算力、你在该矿池的这个账户下有多少台矿机，以及你的总收益。

## 6. 祝你成功！

祝你成功，挖 ETC 愉快！

你可以在这里观看完整的视频讲解：

[在 YouTube 上观看播放列表](https://www.youtube.com/playlist?list=PLIzptAKK7iDTX6Clfd7KoD6W7gSGpb9hv)

---

**感谢阅读本文！**

想进一步了解 ETC，请访问：https://ethereumclassic.org
