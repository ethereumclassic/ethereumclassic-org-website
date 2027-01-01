---
title: Замена алгоритма Proof of Work в ETC на Keccak256
summary: Предлагал заменить Etchash, Proof of Work в ETC, на Keccak-256 без DAG. Обсуждался с 2019 года и отозван 2022-05-20 без консенсуса.
aliases: [ECIP-1049]
translation: machine
---

ECIP-1049 открыт от имени Alexander Tsankov в январе 2019 года, после атак 51% того месяца. Bob Summerwill указан соавтором. Предложение заменило бы Ethash, позже Etchash, на Keccak-256 без DAG. В тексте утверждается, что отдельный алгоритм создал бы у ETC собственную майнинговую базу, что арендованные у Ethereum мощности было бы труднее привлечь и что контракты смогли бы проверять заголовки блоков уже имеющейся функцией `keccak256`.

Предложение обсуждали годами, в том числе на [созвоне Core Devs 2022-02-23](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results). Bob Summerwill отозвал его в [PR 486](https://github.com/ethereumclassic/ECIPs/pull/486), принятом 2022-05-20, сославшись на отсутствие активной работы и ясного консенсуса и на упущенное окно перед переходом Ethereum на Proof of Stake. [[ecip-1095]], вариант с обычным SHA3-256 от 2020 года, называет себя заменой ECIP-1049.
