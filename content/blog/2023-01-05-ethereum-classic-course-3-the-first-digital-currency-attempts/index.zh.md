---
title: "最早的数字货币尝试"
translation: machine
---

---
**你可以在这里收听或观看本期视频：**

::video{provider=youtube id=2CEE6Chfrpg}

---

## 回顾密码朋克

![密码朋克的工作与 ETC](./etc-course-3-intro.png)

上一课我们讲到，Ethereum Classic（ETC）及其极为安全、用途广泛的功能，是几十年来一群人努力的成果。他们看到了公钥密码学的潜力，希望用它打造一个不受中心化、不被特殊利益集团控制和操纵的互联网。

这群人就是密码朋克。

在本期 Ethereum Classic 课程中，我们将讲解他们最早的数字货币尝试是如何运作的，以及这些尝试如何成为 Bitcoin 进而成为 Ethereum Classic 的一部分。

## Adam Back 与 Hash Cash

![HashCash](./hashcash.png)

HashCash 使用工作量证明（这正是 Bitcoin 的核心技术，也是 ETC 如今所用共识机制的核心）来拦截点对点电子邮件系统中的垃圾邮件。

它的做法是：发件方邮件服务器在发送邮件之前必须完成大量计算工作，并在邮件上附上工作量证明戳，供收件方服务器验证这些工作确实已经完成。

举例来说，如果每封邮件要求 1 分钟的计算量，那么攻击者想发送 100 万封垃圾邮件，其服务器就得工作 100 万分钟才能发动攻击。

这样一来，就能实现一个几乎没有垃圾邮件的点对点电子邮件系统。

## Nick Szabo 与 Bit Gold

![Bit Gold](./bit-gold-course.png)

1998 年初，Nick Szabo 读到 HashCash 后，立刻把工作量证明戳和数字黄金联系了起来。数字黄金就是把现实世界中黄金的概念类比到数字世界。

基于这个想法，他设计了一个名为 Bit Gold 的系统，它成为 Bitcoin 的前身，也因此是 ETC 的前身。

Bit Gold 让网络中的一组机器去生成工作量证明戳，每一个戳都被视为数字黄金。

这种方式确保生成工作量证明戳的成本非常高，就像从自然界开采真实黄金的成本很高一样，从而让 Bit Gold 的证明成为一种稳健货币，只不过是在互联网上。

## Wei Dai 与 B-money

![B-money](./b-money.png)

1998 年初，Wei Dai 与 Nick Szabo 讨论了工作量证明和 Bit Gold 的想法，并在 1998 年底提出了 B-money，即 Bit Gold 的一种变体。

B-money 作为网络协议的运作方式与 Bitcoin 的设计非常接近，也正是 Ethereum Classic 所采用的点对点与货币奖励方式。

简单来说，在网络的所有节点中，有一个被称为矿工的子群体负责生成 Bit Gold，然后发送给网络中的其他节点验证。其他节点确认这些工作量证明戳合法后，就会在各自维护的账本中，为矿工的账户记入一定数量为此发行的数字货币。

## Hal Finney 与 RPOW

![RPOW](./rpow.png)

Hal Finney 也尝试基于 Bit Gold 模型打造一个工作量证明货币系统，他称之为 RPOW，即可重复使用的工作量证明（Reusable Proofs of Work）。

和 HashCash、Bit Gold、B-money 一样，RPOW 的部分设计被 Satoshi Nakamoto 吸收进了 Bitcoin，也构成了 ETC 蓝图的一部分。

RPOW 由一台中心化的验证服务器组成，负责确认用户之间发送的工作量证明是否合法。用户在自己的机器上生成 Bit Gold，再通过电子邮件发送给他人作为付款。

这个系统没有流行起来，因为中心化服务器是一个单点故障，但它的验证流程是对整个行业的重要贡献。

## Bitcoin 与 Ethereum Classic

![Bitcoin 与 Ethereum Classic](./btc-etc-course.png)

Satoshi Nakamoto 所做的，是把这些开创性的想法整合进 Bitcoin，而 Ethereum Classic 又在基础安全上沿用了 Bitcoin 模型的大部分内容。

下一课我们将详细讲解这一点。

---

**感谢阅读本文！**

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
