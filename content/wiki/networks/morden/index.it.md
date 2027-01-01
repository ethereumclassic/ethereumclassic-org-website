---
title: Testnet Morden Classic
summary: La prima testnet Proof of Work di Ethereum, del 2015, tenuta in funzione sul lato Classic come Morden Classic ed esclusa dal supporto della comunità con l'aggiornamento Phoenix del 2020.
translation: machine
---

Morden era la testnet Proof of Work lanciata insieme a Ethereum nel 2015 e minata con Ethash. Il [post sul lancio di Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) ne riassume la storia in breve.

> 2015 genesi con Ethereum, Proof-of-Work Ethash, 2016 problemi con Starting Nonce `2**20`, 2017 la Ethereum Foundation l'ha abbandonata, 2017 Morden Classic

Dopo l'abbandono della Ethereum Foundation, i client di Ethereum Classic la tennero in vita come Morden Classic, con chain ID 62, network ID 2 e una moneta chiamata Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Geth Classic la eseguiva con `geth --testnet` e Parity Ethereum con `parity --chain morden`. Multi-Geth non l'ha mai supportata ([eth-classic/morden](https://github.com/eth-classic/morden)).

Gli aggiornamenti di ETC venivano eseguiti su Morden prima che sulla mainnet. [[atlantis]] si attivò al blocco 4,729,274 a luglio 2019 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)) e [[agharta]] al blocco 5,000,381 il 2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

Il lancio di [[mordor]] del 2019-10-04 doveva sostituirla. Poi [[ecip-1088]], l'aggiornamento [[phoenix]], pose fine al supporto.

> Sia il client Geth Classic sia la testnet Morden non saranno più supportati dalla comunità e non riceveranno gli aggiornamenti _Phoenix_.

A ottobre 2021 furono pubblicati due bootnode per chi vuole archiviare la catena. Il README indica OpenEthereum v3.2.6, Parity Ethereum v2.7.2 e Classic Geth v6.1.12 come client che conoscono ancora la sua ultima configurazione, e fa notare che il nonce iniziale diverso da zero impedisce a Geth, Multi-Geth e Core-Geth di sincronizzarla ([eth-classic/morden](https://github.com/eth-classic/morden)).
