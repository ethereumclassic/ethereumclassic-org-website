---
title: Morden Classic-testnet
summary: Het oorspronkelijke Ethereum Proof-of-Work-testnet uit 2015, aan de Classic-kant voortgezet als Morden Classic en met de Phoenix-upgrade van 2020 niet langer door de community ondersteund.
translation: machine
---

Morden was het Proof-of-Work-testnet dat in 2015 samen met Ethereum werd gelanceerd en met Ethash minede. Het [lanceringsbericht van Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) legt zijn geschiedenis kort vast.

> Genesis in 2015 met Ethereum, Ethash Proof-of-Work, 2016 problemen met Starting Nonce `2**20`, 2017 liet de Ethereum Foundation het vallen, 2017 Morden Classic

Nadat de Ethereum Foundation het had achtergelaten, hielden Ethereum Classic-clients het in stand als Morden Classic, met chain ID 62, netwerk-ID 2 en een munt genaamd Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Geth Classic draaide het met `geth --testnet` en Parity Ethereum met `parity --chain morden`. Multi-Geth heeft het nooit ondersteund ([eth-classic/morden](https://github.com/eth-classic/morden)).

ETC-upgrades draaiden op Morden vóór het mainnet. [[atlantis]] werd in juli 2019 actief bij blok 4,729,274 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)) en [[agharta]] bij blok 5,000,381 op 2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

De lancering van [[mordor]] op 2019-10-04 was bedoeld om het te vervangen. [[ecip-1088]], de [[phoenix]]-upgrade, beëindigde daarna de ondersteuning.

> Zowel de Geth Classic-client als het Morden-testnet worden niet langer door de community ondersteund en krijgen de _Phoenix_-upgrades niet.

In oktober 2021 werden twee bootnodes gepubliceerd voor wie de keten wil archiveren. De README noemt OpenEthereum v3.2.6, Parity Ethereum v2.7.2 en Classic Geth v6.1.12 als clients die de laatste configuratie nog kennen, en merkt op dat de starting nonce die niet nul is, Geth, Multi-Geth en Core-Geth ervan weerhoudt het te synchroniseren ([eth-classic/morden](https://github.com/eth-classic/morden)).
