---
title: Veelgestelde vragen voor ontwikkelaars
summary: Veelgestelde vragen voor wie wil bijdragen aan Ethereum Classic of er apps op wil bouwen.
translation: machine
---

> Vind je hier geen antwoord op je vraag? Vraag het dan op de [Discord](/channels/)-server van de ETC-community. Vooral het kanaal `#dev-general` op de ETC Discord is interessant.

Wil je leren hoe je een app of protocol op Ethereum Classic bouwt? Dan is deze pagina voor jou.

## Wat voor apps kan ik op ETC bouwen? {#what-can-i-build-on-etc}

ETC gebruikt de Turing-complete EVM, dus elk soort smart-contractsysteem kan op ETC worden gedeployd, van multisigs tot DeFi, NFT's en alles waar je dromen je heen brengen. Elke app die op Ethereum kan worden gedeployd, kan ook op Ethereum Classic worden gedeployd.

Sommige andere ketens hebben een geschiedenis van het censureren van bepaalde apps en transacties. Wil je zeker weten dat je app precies draait zoals geprogrammeerd, zonder uitval, censuur of inmenging van derden, overweeg dan om op Ethereum Classic te deployen!

Voorbeelden van apps die op Ethereum Classic zijn gedeployd vind je in de sectie [apps](/apps/).

## Wat is het verschil tussen ETH en ETC bij het schrijven van apps? {#eth-vs-etc-for-app-developers}

Bij het schrijven van contracten is er geen verschil. Je gebruikt dezelfde ontwikkeltools en dezelfde programmeertaal (vooral Solidity) als bij Ethereum.

Het belangrijkste verschil met Ethereum is dat ETC een ander app-ecosysteem heeft, dus de bestaande contracten waarmee je direct kunt werken zijn anders. Moet je aansluiten op een bestaand asset op Ethereum, dan kun je een wrapped asset of [cross-chain bridges](/apps/) gebruiken, of zelfs je eigen versie van die assets deployen.

## Hoe ontwikkel ik apps voor Ethereum Classic? {#how-to-develop-apps}

Bekijk de sectie [ontwikkelhandleidingen](/development-guides/) en de sectie [ontwikkeling](/development/) voor tutorials en tools die je helpen op Classic te deployen.

## Hoe deploy ik op de Ethereum Classic-blockchain? {#how-to-deploy-to-etc}

Zorg eerst voor wat ETC om het gas voor het deployen van je contract te betalen, en zorg er dan voor dat je op het Ethereum Classic-netwerk (Chain ID 61) deployt en niet op het Ethereum-netwerk (Chain ID 1).

::see-also{ids="mainnet"}

## Zijn er openbare RPC-endpoints waarmee ik op ETC kan deployen? {#are-there-public-rpc-endpoints}

Ja. Wil je geen eigen Ethereum Classic-node draaien, synchroniseren en onderhouden, dan zijn er een aantal openbare endpoints die je gratis kunt gebruiken.

Kijk in de sectie [RPC-endpoints](/rpc-endpoints/) en op [ChainList.org](https://chainlist.org/chain/61).

## Kan ik financiering krijgen om op Ethereum Classic te bouwen? {#can-i-get-funding}

Er zijn verschillende programma's geweest die ontwikkeling op ETC aanmoedigen. Een daarvan is de [ETC Grants DAO](/etc-grants-dao/), waarvoor BITMAIN en ANTPOOL in juli 2022 10 miljoen dollar toezegden. De ETC Cooperative stapte er eind 2024 uit en sindsdien beheert BITMAIN het programma. Vraag na of een programma aanvragen aanneemt voordat je erop rekent.

Ethereum Classic heeft geen centrale schatkist, dus alle bijdragen aan het project worden van buitenaf gefinancierd. Dat geldt voor bijdragers die hun tijd schenken en voor financiële prikkels van derden.

## Hoe kan ik helpen met de ontwikkeling van het Ethereum Classic-protocol? {#how-to-help-protocol-development}

Je kunt voorstellen voor protocolupgrades indienen via het [ECIP](/ecips/)-proces. Je helpt de codebases van clients onderhouden via de GitHub-repository's van de [clients](/clients/) waaraan je wilt meewerken.

::see-also{ids="ecip-1000"}
