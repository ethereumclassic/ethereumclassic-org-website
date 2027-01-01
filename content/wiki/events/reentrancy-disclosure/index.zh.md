---
title: Ethereum 合约中的递归调用问题被披露
summary: Peter Vessenes 描述了合约如何能在更新完余额之前被再次调用。
translation: machine
---

一笔 ether 转账可能把控制权交给接收方的代码。如果发送方只在转账返回之后才记录这笔提款，接收方就可以针对同一余额再次请求提款。
