---
summary: "Клиент ETC на Go от Diego LL, который следует за основным go-ethereum и добавляет нативную поддержку Mainnet ETC (--classic) и Mordor."
aliases: [Go Ethereum Classic, Geth Classic, go-ethereum-classic]
translation: machine
---

Getc, сокращение от Go Ethereum Classic, это форк [go-ethereum](https://github.com/ethereum/go-ethereum), который следует за его текущими релизами и добавляет правила Ethereum Classic и Mordor. Его сопровождает [[diego-ll]], как и [[core-geth]], основанный на более старой версии go-ethereum. Релизы Classic Geth с 2016 по 2019 год происходили из более раннего, отдельного форка.

Версия v1.17.12-etc.1 вышла 2026-12-23 для Linux, macOS и Windows. При майнинге она ориентируется на лимит газа блока 8 миллионов и добавляет API `trace_`. Правила консенсуса не изменились.

Она открывает каталог данных, созданный Core-Geth с настройками по умолчанию, без новой синхронизации, но при первом запуске переписывает сохранённые настройки, поэтому сначала сделайте резервную копию каталога. Задайте `--datadir`, так как каталог по умолчанию тот же, что использует обычный Geth. Правила Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) находятся в ветке `forks/wasp` и пока не вышли ни в одном релизе. Команды есть на [странице PQAI](/pqai/#geth-classic).
