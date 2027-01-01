---
summary: "Plugin die ondersteuning voor het ETC-mainnet (chain 61) en Mordor aan de Nethermind-client toevoegt, te draaien met --config classic."
translation: machine
---

Netc is de Nethermind ETC Plugin. Hij leert [Nethermind](https://github.com/NethermindEth/nethermind), een in C# geschreven Ethereum-client, de regels van Ethereum Classic en Mordor. Elke release komt als losse plugin en als bundel met Nethermind voor Linux, macOS en Windows.

Versie v2.3.0.2 is uitgebracht op 2026-12-09, gebouwd op Nethermind 2.3.0. Ze verhelpt twee consensusfouten op het ETC-mainnet, en de releasenotes raden de upgrade aan voor elke mainnet-node. De configuraties `classic` en `mordor` gebruiken snap sync en bieden JSON-RPC aan op 127.0.0.1:8545.

Miners maken verbinding via `eth_getWork` en `eth_submitWork`. De regels voor Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) staan op de branch `forks/wasp` en zitten nog in geen release. De [PQAI-pagina](/pqai/#nethermind-etc-plugin) bevat de commando's.
