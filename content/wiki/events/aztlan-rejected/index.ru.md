---
title: От обновления Aztlán отказываются
summary: 2020-02-26 на созвоне основных разработчиков решили отклонить Aztlán, его исправление Phoenix и патч для тестовых сетей после того, как из-за проблем с EIP-2200 сломались обе тестовые сети, и написать Phoenix с нуля.
caption: Ошибки EIP-2200 топят Aztlán, и Phoenix начинают заново.
translation: machine
---

Aztlán ([[ecip-1061]]) принёс в ETC EIP-2200 без EIP-1884 и был запущен в тестовых сетях [[mordor|Mordor]] и [[kotti|Kotti]]. Затем начали накапливаться исправления. 2020-02-20 [[meowsbits]] изложил цепочку событий. [[ecip-1078]] заменил EIP-2200 на EIP-1283 и EIP-1706, Грег считал, что EIP-2200 реализован в go-ethereum, Multi-Geth и Parity неверно, клиенты пропатчили, а исправление «сломало бы Kotti и Mordor», поэтому [[ecip-1086]] предложил сделать послабление для тестовых сетей ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)).

> Так что теперь никто толком не знает, что вообще должен был делать EIP2200

2020-02-21 [[talha-cross]] открыл pull request с предложением отклонить все три «из-за опасений за безопасность и стабильность и чтобы двигаться дальше и написать предложение phoenix с нуля» ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). Созвон состоялся в Discord в 13:00 UTC 2020-02-26 ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)). В его протоколе зафиксированы «общее согласие об отклонении aztlan (1061), исправления phoenix (1078) и исправления для тестовых сетей (1086)», приблизительный консенсус о переводе [[ecip-1088]] в статус last call и «возврат тестовых сетей к цепи agharta» ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)). [[yaz-khoury]] влил отклонение в 15:16 UTC ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). Новый форк [[phoenix]] позже назначили на блок 10,500,839 в Mainnet ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)).
