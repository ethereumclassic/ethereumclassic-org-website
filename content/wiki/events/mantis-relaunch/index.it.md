---
title: IOHK rilancia Mantis
summary: Il 2020-12-09 IOHK ha pubblicato Mantis v3.2.1 e un nuovo wallet Mantis, l'ultima di tre versioni di rilancio che hanno realizzato prototipi di checkpointing e di una prototesoreria per ETC.
caption: Il client Scala di IOHK torna con checkpointing e una tesoreria.
translation: machine
---

[[iohk-mantis]] ha pubblicato la v3.2.1 alle 10:56 UTC del 2020-12-09, “la terza della serie in tre fasi delle versioni del rilancio di Mantis che realizzeranno un prototipo di Treasury + Check-pointing per la rete ETC” ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v.3.2.1)). La prima fase, la v3.0.0, era uscita il 2020-10-22 ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v3.0.0)).

Il post di IOHK firmato da Niamh Ahern elencava un client, un'interfaccia grafica [[mantis-wallet-wallet]] per mainnet, Sagano e Mordor, un faucet e un explorer, e rimandava i lettori a un evento di lancio su Crowdcast con “un keynote di Charles Hoskinson”. Descriveva il checkpointing ([[ecip-1097]]), in cui “Un'autorità fidata può scegliere il blocco su cui emettere un checkpoint”, e una prototesoreria ([[ecip-1098]]) ([IOHK](https://iohk.io/en/blog/posts/2020/12/09/the-new-mantis-bringing-security-and-stability-to-the-ethereum-classic-ecosystem-1/)).

> La proposta prevede di distribuire l'80% delle ricompense di mining esistenti ai miner e il 20% allo smart contract della prototesoreria.

ECIP-1098 è stato poi ritirato ([[ecip-1098-withdrawn]]). Nel 2025 [[chippr-robotics]] ha fatto un fork del codice con il nome [[fukuii]], il cui README dice che IOHK “ha costruito Mantis come client Scala per la rete Ethereum Classic, poi lo ha abbandonato” ([GitHub](https://github.com/chippr-robotics/fukuii)).
