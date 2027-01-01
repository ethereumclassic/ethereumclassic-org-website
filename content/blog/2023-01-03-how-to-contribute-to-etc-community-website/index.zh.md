---
title: "社区网站"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=qiexydHMM3A}

---

**本文是系列文章的第二篇，该系列介绍为 Ethereum Classic 做贡献的各种方式。**

本系列的视频和文章标题均以“如何为 ETC 做贡献：”开头，后接以下主题：

1. 改进提案流程（ECIP）
2. 社区网站
3. 社区推文
4. 社区志愿服务
5. 挖矿
6. 运行节点
7. 捐款
8. 开发 DApp

## 什么是社区网站？

![社区网站。](./2.png)

Ethereum Classic 是一个去中心化的区块链网络，没有总裁、CEO，也没有基金会集中指挥生态内外发生的一切。

所有基础设施和资源都由志愿者、捐助者以及去中心化主义慈善家聘请的专业人士贡献和管理。

社区网站 ethereumclassic.org 就是这些资源之一。

这个网站汇集了生态中的文章、视频、链接、工具、教育内容、应用和服务，内容非常齐全。

## 谁可以为社区网站做贡献？

这是一个开源项目，世界上大多数人都可以为 Ethereum Classic 社区网站做贡献。

贡献流程在一个叫 GitHub 的平台上进行，想要贡献的人必须在那里注册账号才能提交自己的想法。

ETC 社区网站有管理员和编辑，所有提交的内容和链接都会经过审核，根据其与 ETC 的相关程度以及是否符合 Code Is Law 理念决定是否采纳。

## 可以为社区网站贡献哪些内容？

![各种类型的内容。](./3.png)

从新闻栏目可以看出，可以提交的内容有很多种。更完整的列表如下：

1. 外部文章的链接
2. 外部视频的链接
3. 原创文章
4. 常见问题
5. “为什么选择 Classic？”栏目
6. 知识库
7. 服务页面
8. 社区页面
9. 网络页面
10. 挖矿页面
11. 开发页面
12. 其他所有静态页面（关于、网站地图等）

本文将具体介绍如何向 ETC 社区网站博客贡献视频链接、外部文章链接和原创文章。

## 查看包含说明的 Readme 文件

![Readme 文件。](./5.png)

如果你想贡献，第一步最好先访问：

[https://github.com/ethereumclassic/ethereumclassic.github.io](https://github.com/ethereumclassic/ethereumclassic.github.io)

这是网站代码仓库在 GitHub 上的主页。向下滚动，你会看到“README”部分，里面有总体说明。

在这些说明中你会看到，提交一些简单内容有一种便捷方式，此外还有一种使用 GitHub 平台的较复杂流程。

下面我们分别介绍。

## 通过便捷方式贡献文章链接

![通过便捷方式提交文章链接。](./6.png)

如果你在某个外部网站上看到一篇有关 ETC 的有趣文章、新闻或分析，可以到下面地址的“issues”栏目新建一个 issue，提议收录这个链接：

[https://github.com/ethereumclassic/ethereumclassic.github.io/issues/new](https://github.com/ethereumclassic/ethereumclassic.github.io/issues/new)

在新建 issue 页面，填写 issue 标题和你想添加该链接的理由，然后粘贴链接。

接着点击“Submit new issue”。

剩下的工作交给 ETC 社区网站的管理员处理。

## 通过便捷方式贡献视频链接

![通过便捷方式提交视频链接。](./7.png)

如果你知道某个有趣的视频，可以到下面地址的“issues”栏目新建一个 issue，提议收录这个视频的链接：

[https://github.com/ethereumclassic/ethereumclassic.github.io/issues/new](https://github.com/ethereumclassic/ethereumclassic.github.io/issues/new)

在新建 issue 页面，填写 issue 标题和你想添加该视频的理由，然后粘贴视频链接。

接着点击“Submit new issue”。

剩下的工作交给 ETC 社区网站的管理员处理。

## 通过 GitHub Pull Request 贡献文章链接

![通过 GitHub 流程提交文章链接。](./8.png)

要通过 GitHub 流程贡献外部文章链接，需要先访问 ETC 网站代码仓库的主页：

[https://github.com/ethereumclassic/ethereumclassic.github.io](https://github.com/ethereumclassic/ethereumclassic.github.io)

在那里点击“content”文件夹。

下一个界面中，网站的各类内容都按文件夹分好了。

如图所示，点击“news”文件夹。

![打开链接的 yaml 文件。](./9.png)

现在你已进入存放外部文章链接的文件夹，打开名为“links.collection.en.yaml”的文件。

![按正确格式添加链接。](./10.png)

在文件中，你会看到所有已提交的链接按列排列，最新的在最上面。

要添加你的链接，点击编辑按钮，把链接加在列的最上方，然后到页面底部点击“Propose changes”。

请务必严格遵循该文件使用的格式：

```
- date: yyyy-mm-dd
   link:
   author:
   source:
   title: “”
   tags: [“”, “”]
```

## 通过 GitHub Pull Request 贡献视频链接

![通过 GitHub 流程提交视频链接。](./12.png)

要通过 GitHub 流程贡献视频链接，需要先访问 ETC 网站代码仓库的主页：

[https://github.com/ethereumclassic/ethereumclassic.github.io](https://github.com/ethereumclassic/ethereumclassic.github.io)

在那里点击“content”文件夹。

下一个界面中，网站的各类内容都按文件夹分好了。

如图所示，点击“videos”文件夹。

![打开视频的 yaml 文件。](./13.png)

现在你已进入存放视频链接的文件夹，打开名为“videos.collection.en.yaml”的文件。

（你也可以选择其他语言对应的文件。）

![按正确格式添加视频链接。](./14.png)

在文件中，你会看到所有已提交的视频链接按列排列，最新的在最上面。

要添加你的视频链接，点击编辑按钮，把链接加在列的最上方，然后到页面底部点击“Propose changes”。

请务必严格遵循该文件使用的格式：

```
- title: ""
  date: yyyy-mm-dd
  uploaded: yyyy-mm-dd
  youtube: 
  tags: ["", “”]
  author:
  authorYoutube:
```

## 贡献完整文章

![Fork ETC 社区网站。](./15.png)

要贡献完整文章，你需要在自己的 GitHub 账号下 fork 网站的 master 分支，再从 fork 创建一个 pull request。

为此，先访问 ETC 社区网站代码仓库的主页：

[https://github.com/ethereumclassic/ethereumclassic.github.io](https://github.com/ethereumclassic/ethereumclassic.github.io)

然后如图所示，点击右上角的“Fork”按钮。

![在 URL 中看到你的 fork。](./16.png)

进入你 GitHub 账号下的 ETC 社区网站 fork 后，左上角会显示它托管在你的 GitHub URL 下。

在你的 fork 主页上，点击“content”。

![打开 blog 文件夹。](./17.png)

由于这是 ETC 社区网站的副本，所有文件夹和文件结构都完全相同。

在下一个界面中点击“blog”文件夹，ETC 社区网站上发布的原创文章都存放在这里。

![新建文件。](./18.png)

下一个界面会显示网站创建以来所有文章的文件夹。

要添加你的文章，如图所示，打开右上角写着“Add file”的下拉菜单。

然后选择“Create new file”。

![完成文章需要做的四件事。](./19.png)

在下一个界面中，创建新文章需要做四件事：

1. 在顶部按以下格式填写正确的文件夹路径名：

/yyyy-mm-dd-my-article/index.md

2. 然后按正确格式填写文件头：

```
title: ""
date: yyyy-mm-dd
author: 
contributors: [""]
tags: ["", ""]
linkImage: ./[image-name].png
```

3. 在文件头下方撰写正文。

4. 内容准备好后，点击页面底部的“Commit new file”按钮，向 ETC 社区网站的 master 分支创建一个新的 pull request。

剩下的工作交给 ETC 社区网站的管理员处理。

## 欢迎你来贡献！

希望这篇说明解答了你对如何为 ETC 网站做贡献的疑问。

欢迎你为 Ethereum Classic 做贡献。

好点子永远受欢迎！

---

**感谢阅读本文！**

开始为 ETC 社区网站做贡献，请访问：[https://github.com/ethereumclassic/ethereumclassic.github.io](https://github.com/ethereumclassic/ethereumclassic.github.io)

了解更多关于 ETC 的信息，请访问：[https://ethereumclassic.org](/)
