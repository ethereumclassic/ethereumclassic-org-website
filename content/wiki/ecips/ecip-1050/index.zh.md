---
title: 状态码
summary: FISSION 状态码，一套类似 HTTP 状态码、通用的单字节智能合约结果代码，作为 ETC 最佳实践已定稿（Final）。
translation: machine
---

FISSION 的 Brooklyn Zelenka 和 Boris Mann 于 2018 年 12 月撰写了 ECIP-1050。合约将一个状态字节作为第一个返回值。高半字节表示类别（通用、权限、查找或匹配、协商、可用性等），低半字节表示原因，例如失败、成功或等待中，这样其他合约无需人工介入即可作出反应，钱包也能显示翻译后的消息。

这些代码与带原因说明的 `revert` 并存，无需修改协议。ECIP-1050 是一项 ECBP（最佳实践），状态为 Final。
