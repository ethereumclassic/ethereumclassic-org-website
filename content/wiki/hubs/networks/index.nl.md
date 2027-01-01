---
title: Netwerken
summary: Het mainnet van Ethereum Classic, het Mordor-testnet en de testnets die eraan voorafgingen, met chain ID's, en hoe je voor ontwikkeling een eigen privénetwerk draait.
sections:
  - title: Actieve netwerken
  - title: Testnets buiten gebruik
    description: Testnets die niet meer draaien of die de onderhouden clients niet meer ondersteunen. Ze staan hier voor de volledigheid, en hun chain ID's duiken nog op in oude walletinstellingen en deploymentbestanden.
translation: machine
---

Ethereum Classic heeft één mainnet, chain ID 61, en één openbaar testnet, [[mordor]], chain ID 63. Mordor wordt net als mainnet met Etchash gemined en krijgt elke upgrade eerder dan mainnet, dus daar probeer je een contract in het openbaar uit voordat het live gaat. De munt ervan heeft geen waarde en komt uit faucets, of door hem zelf te minen met `geth --mordor --mine` in Core-Geth.

Voor het dagelijkse werk is een openbaar testnet te traag. Een private keten op je eigen computer maakt een blok aan op het moment dat je een transactie verstuurt, en je kunt haar weggooien en binnen enkele seconden opnieuw beginnen. [[local-devnet]] laat zien hoe je er een draait met Core-Geth of een lokale simulator, ingesteld op dezelfde EVM-regels als mainnet.

ETC houdt zijn EVM in lijn met die van Ethereum, op een paar randgevallen na, dus contracten die op een Ethereum-testnet werken, gedragen zich op ETC hetzelfde. Het verschil blijkt waar een Ethereum-upgrade nog niet op ETC is overgenomen. Test op Mordor vóór een release op mainnet om die gevallen te ondervangen.

Vóór Mordor waren er meerdere ETC-testnets tegelijk. Mordor werd op 2019-10-04 gelanceerd als vervanger van Morden, Kensington en Nazgul ([lanceringsbericht](/blog/2019-10-04-mordor-testnet-launch/)), en Kotti, een proof-of-authority-netwerk, draaide er tot 2023 naast.

Werkt een faucet niet, vraag dan om testnetgeld in de ruimte dev-general van de Ethereum Classic [Discord](/channels/). [[chainlist|Chainlist]] voegt Mordor met zijn RPC-endpoints en explorer toe aan een web3-wallet ([Mordor op Chainlist](https://chainlist.org/chain/63)).
