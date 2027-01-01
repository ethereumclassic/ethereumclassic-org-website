---
summary: "Клиент на Rust для Ethereum Classic и Mordor, построенный на неизменённом Reth с собственными синхронизацией Proof of Work, майнингом и правилами ETC."
translation: machine
---

Retc запускает Ethereum Classic и Mordor на [Reth](https://github.com/paradigmxyz/reth), клиенте Ethereum, написанном на Rust. В Reth нет Proof of Work, поэтому Retc приносит свои синхронизацию, проверки Etchash и майнинг, а код Reth оставляет без изменений. Он распространяется под лицензиями Apache 2.0 и MIT.

Проект называет это новым кодом, к которому следует относиться как к экспериментальному. Первый релиз, v0.1.0, вышел 2026-12-31 с готовыми сборками для Linux и для Mac с чипом Apple. Для сборки из исходников нужен Rust 1.100 или новее. Snap-синхронизации в нём нет. Узел либо проигрывает цепь с генезиса, либо с помощью `retc download` начинает со снимка, который публикует проект.

Майнеры подключаются через `eth_getWork` и `eth_submitWork`. Правила Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) находятся в ветке `forks/wasp`. Команды есть на [странице PQAI](/pqai/#retc).
