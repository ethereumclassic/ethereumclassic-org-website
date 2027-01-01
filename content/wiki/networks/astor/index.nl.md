---
title: Astor-testnet
summary: Een experimenteel testnet voor Keccak-256 Proof of Work, de mining-wijziging die in ECIP-1049 is voorgesteld, met chain ID 212 in Hyperledger Besu van 2021 totdat Besu het in 2023 liet vallen.
translation: machine
---

Astor was een testnet voor mining met Keccak-256 (SHA3) in plaats van Ethash, de wijziging die [[ecip-1049]] voorstelt. Het [lanceringsbericht van Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) noemt het onder de ETC-testnets van 2019.

> Genesis in 2019, SHA3 Proof-of-Work, geen clientondersteuning, experimenteel testnet

Hyperledger Besu voegde op 2021-03-14 een Astor-configuratie toe met chain ID 212 en ECIP-1049 actief vanaf het genesisblok ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)). Een pull request van Core-Geth voor Keccak-mining bevatte een Astor-configuratie met netwerk-ID en chain ID 212, en werd gesloten zonder te worden samengevoegd ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)). Volgens de notulen van de call van de core-ontwikkelaars van 2022-02-23 stond het werk er zo voor.

> Ondersteuning voor Astor is al geïntegreerd in Besu. Er is een pull request voor core-Geth (en er zijn met succes blokken gemined op Astor), maar er is nog wat herarchitectuur nodig om het schoon genoeg te maken om te integreren.

Besu verwijderde Astor samen met Ropsten, Kiln en Shandong in 23.1.0, samengevoegd op 2023-01-02. De changelog noemt ze verouderde netwerken waarvoor de gebruiker nu zelf een genesisbestand moet aanleveren ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)). ECIP-1049 werd op 2022-05-20 ingetrokken zonder het mainnet te bereiken, en het register ethereum-lists kent chain ID 212 nu toe aan een netwerk dat er niets mee te maken heeft ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
