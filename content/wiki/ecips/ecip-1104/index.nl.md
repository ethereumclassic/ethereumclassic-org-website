---
title: Mystique, upgrades van EVM en protocol
summary: De specificatie van de Mystique hard fork, die in februari 2022 bij blok 14,525,000 de London-wijzigingen van Ethereum naar ETC bracht, zonder het verbranden van transactiekosten uit EIP-1559.
translation: machine
---

Cody Burns schreef ECIP-1104 op 2021-07-28. Uit London neemt de ECIP EIP-3529 over, die de gasteruggave voor SELFDESTRUCT verwijdert en de teruggaven voor SSTORE verlaagt, en EIP-3541, die nieuwe contracten weigert waarvan de code met de byte 0xEF begint.

EIP-1559 en de opcode BASEFEE (EIP-3198) ontbreken, omdat een verbrande base fee botst met het monetair beleid van [[ecip-1017]]. Ook het uitstel van de difficulty bomb uit EIP-3554 ontbreekt, omdat ETC de bomb al had verwijderd. De activeringsblokken waren 5,520,000 op Mordor, 5,578,000 op Kotti en 14,525,000 op mainnet, waar [[mystique]] op 2022-02-12 actief werd. De ECIP noemt Core-Geth en Hyperledger Besu als de clients die de fork implementeren. De ECIP is Final.
