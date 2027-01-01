---
summary: "Плагин, добавляющий в клиент Nethermind поддержку Mainnet ETC (сеть 61) и Mordor, запускается с --config classic."
aliases: [Nethermind ETC Plugin]
translation: machine
---

Netc это Nethermind ETC Plugin. Он обучает [Nethermind](https://github.com/NethermindEth/nethermind), клиент Ethereum, написанный на C#, правилам Ethereum Classic и Mordor. Каждый релиз выходит как отдельный плагин и как сборка вместе с Nethermind для Linux, macOS и Windows.

Версия v2.3.0.2 вышла 2026-12-09 и построена на Nethermind 2.3.0. Она исправляет две ошибки консенсуса в Mainnet ETC, и в примечаниях к ней обновление рекомендуется каждому узлу Mainnet. Конфигурации `classic` и `mordor` используют snap-синхронизацию и отдают JSON-RPC на 127.0.0.1:8545.

Майнеры подключаются через `eth_getWork` и `eth_submitWork`. Правила Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) находятся в ветке `forks/wasp` и пока не вышли ни в одном релизе. Команды есть на [странице PQAI](/pqai/#nethermind-etc-plugin).
