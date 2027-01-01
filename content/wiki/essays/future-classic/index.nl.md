---
title: De toekomst van Classic
summary: Een overzicht van de toekomstige ontwikkeling en van hoe besluiten worden genomen in het Ethereum Classic-ecosysteem, op basis van zijn geschiedenis en principes.
translation: machine
---

Anders dan veel andere blockchainprojecten heeft Ethereum Classic geen centraal organiserend comité dat de dienst uitmaakt. Wat in het protocol wordt doorgevoerd, wordt dus bepaald door een organisch, meritocratisch systeem dat van onderop ontstaat, en niet van bovenaf. Die aanpak is niet in de eerste plaats ontworpen voor explosieve groei. De afweging is gemaakt voor duurzaamheid op lange termijn, en het doorzettingsvermogen van Ethereum Classic heeft het een sterke positie gegeven voor de volgende groeifase, wanneer netwerkeffecten de adoptie als een sneeuwbal gaan laten aanzwellen.

In deze sectie leggen we dat proces uit, geven we een overzicht op hoofdlijnen van de huidige stand van ETC, en behandelen we kort een paar mogelijke upgrades die nu worden besproken en die voor ETC in het verschiet liggen.

## Het upgradeproces

Ethereum Classic heeft, net als Bitcoin, geen roadmap in de traditionele zin van softwareontwikkeling, maar een proces waarmee goede functies kunnen worden doorgevoerd als en wanneer ze er komen en de community ze goedkeurt.

### ECIP's

Het [proces voor Ethereum Classic Improvement Proposals (ECIP)](/ecips/) is de manier waarop upgrades van Ethereum Classic worden besproken en grondig worden getoetst door de ontwikkelaarscommunity. Het proces is open, en iedereen kan bijdragen door een ECIP op te stellen die ooit in Ethereum Classic kan worden opgenomen.

### Langzaam bewegen en niets kapotmaken

Meestal vraagt het doorvoeren van nieuwe functies om overweldigende steun, of op zijn minst om geen noemenswaardig verzet uit de Ethereum Classic-community. Dat maakt ETC, net als BTC, vrij voorzichtig in zijn technologische ontwikkeling. Omdat geen centrale groep de besluiten over upgrades kleurt, betekent de dreiging van een chain split bij flink verzet dat hard forks op ETC meestal veilig, stapsgewijs en vooral onomstreden zijn.

In plaats van een mentaliteit van "move fast and break things", die financiële schade kan veroorzaken als het misgaat, worden grote updates meestal lang overdacht, verfijnd en getest voordat ze in het protocol komen, zodat er _voor_ een fork goed consensus kan worden bereikt.

Daarnaast wordt er zo veel mogelijk op gelet dat contracten die al in 2015 zijn gedeployd voor altijd getrouw kunnen blijven werken, en dat _Code is Law_ overeind blijft.

Dat betekent niet dat ETC niet opportunistisch kan vernieuwen. Een voorbeeld is de [fork Thanos](/thanos/), die de groeiende DAG van Ethereum aangreep om de veiligheid te vergroten door een anders afgeschreven categorie GPU's ETC te laten minen. Dat was voor Ethereum Classic een makkelijke upgrade waar iedereen bij won.

### Geërfde vernieuwing

Ethereum Classic blijft compatibel met de Ethereum Virtual Machine en erft daardoor alle vernieuwingen op andere EVM-ketens, zoals contractsystemen, ontwikkeltools, bibliotheken en andere algemene concepten die vooral voor die andere ketens zijn gefinancierd en ontwikkeld.

Optimistic rollups, een veelbelovende layer 2-technologie die de schaalbaarheid vergroot met transacties buiten de keten, zijn daar een uitstekend voorbeeld van. Dankzij de aard van vrije open-sourcesoftware hebben projecten en teams zonder enige band met Ethereum Classic miljoenen dollars aan onderzoek en ontwikkeling besteed. Dankzij algemene EVM-compatibiliteit heeft die vernieuwing indirect het nut en de waarde van ETC vergroot.

### Ethereum als testnet

Een voordeel van deze aanpak is dat Ethereum Classic kan toekijken terwijl andere ketens het risico nemen om nieuwe functies door te voeren. Pas als die veilig en doeltreffend blijken, kunnen goede functies met minimaal risico en ontwikkelwerk worden doorgevoerd.

Zo kun je andere EVM-ketens zien als testnets van Ethereum Classic met echte prikkels, met veel strengere tests dan een traditioneel testnet kan bieden.

## Vooruitblik

Dit gedeelte is in januari 2022 geschreven, voordat Ethereum op 2022-09-15 met [[merge|The Merge]] overstapte op Proof of Stake.

Op het moment van schrijven is 2022 net begonnen, en ETC begint het jaar met een golf van activiteit. Een hele reeks nieuwe [apps](/apps/) en gebruikers is organisch samengekomen, en het ETC-ecosysteem begint tekenen van netwerkeffecten te vertonen, die de adoptie als een sneeuwbal laten groeien naarmate het netwerk nuttiger en waardevoller wordt.

De recente groei komt deels door een groeiend leger makers en influencers rond Ethereum Classic die [video's](/videos/) en memes maken en de adoptie via sociale media aanjagen.

### The Merge

De mainnetketen van Ethereum™ komt, ondanks wat kleine vertragingen, steeds dichter bij een overstap van Proof of Work naar Proof of Stake, bekend als _The Merge_. Voor Ethereum Classic wordt dat een uiterst relevante gebeurtenis, want waarschijnlijk gaan de GPU-miners die op straat komen te staan op zoek naar andere ketens om te minen, en Ethereum Classic is een voor de hand liggende keuze.

De migratie van miners van ETH naar ETC brengt waarschijnlijk een nieuwe golf van belangstelling voor het Ethereum Classic-ecosysteem, vergroot de veiligheid van het netwerk en versnelt de adoptie en de netwerkwaarde.

Bovendien staat Ethereum Classic klaar als er tijdens of na "The Merge" problemen op korte termijn zijn, bijvoorbeeld door onvoorziene speltheoretische problemen of protocolexploits door de extra complexiteit. Het biedt dan een uitwijkketen die op het beproefde Ethereum-protocol van vandaag blijft. Op lange termijn leidt de overstap naar Proof of Stake waarschijnlijk tot verdere centralisatie van het mainnet van Ethereum™, waardoor het kwetsbaar wordt voor andere soorten sociale aanvallen, waarvoor ETC opnieuw immuun blijft.

### Versiebeheer van de EVM

Ethereum Classic wil _Code is Law_ nog vele decennia, zo niet eeuwen, overeind houden, en dan wordt _versiebeheer_ van gedeployde contracten een functie van groot nut. Het biedt een aantal grote voordelen voor de werking en het onderhoud van Ethereum Classic op lange termijn. Vooral maakt het veel makkelijker om _Code is Law_ te handhaven en toch flexibel te blijven om de uitvoering van contracten in de toekomst te upgraden.

In plaats van je zorgen te maken of een protocolwijziging, zoals een herprijzing van gas, oude contracten zou breken, zou versiebeheer betekenen dat gedeployde code gegarandeerd altijd draait op een compatibele versie van de EVM, op basis van het bloknummer waarin ze is gedeployd. Daarnaast zouden toekomstige contracten kunnen kiezen voor functionaliteit die oude contracten anders zou breken. Zo kan Ethereum Classic nieuwe technologie bieden, zoals handtekeningschema's, of het gedrag van opcodes toevoegen of wijzigen, zonder bestaande apps te raken.

Ook al draaien ze op een andere versie van de EVM, toekomstige contracten zouden nog steeds via dezelfde (of een vertaalde) API met oude contracten kunnen communiceren, zodat de interoperabiliteit blijft. Er lijkt geen duidelijk nadeel aan versiebeheer te zitten, behalve de extra complexiteit om het te bouwen.

### Layer 2

Het wordt steeds duidelijker dat de enige redelijke manier om blockchains op te schalen in lagen is. Het Lightning Network van Bitcoin loopt voorop in dit veelbelovende nieuwe terrein, en Ethereum volgt met state channels, optimistic rollups, zk-rollups en andere opkomende technologieën.

Layer 2 belooft voldoende garanties voor decentralisatie en minimaal vertrouwen, met een veel hogere transactiecapaciteit doordat de state buiten de keten wordt beheerd en de basisketen wordt gebruikt om die state af te wikkelen. In theorie is er bij veel layer 2-systemen geen bovengrens aan het aantal transacties per seconde, en kunnen ze voldoen aan gebruik op de schaal van een beschaving.

Met de EVM van Ethereum Classic en zijn verbondenheid aan Proof of Work, die uiteindelijk het minen met ETCHash zal domineren, wordt het een van de weinige keuzes voor een basislaag van soeverein niveau die een volledig scala aan L2-oplossingen kan dragen.
