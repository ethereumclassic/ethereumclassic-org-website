---
title: Veelgestelde vragen voor gebruikers
summary: Veelgestelde vragen voor wie hulp zoekt bij het dagelijks gebruik van Ethereum Classic.
translation: machine
---

> Vind je hier geen antwoord op je vraag? Vraag het dan op de [Discord](/channels/)-server van de ETC-community.

Wil je ETC versturen en ontvangen, een van de apps op Ethereum Classic gebruiken, of maak je je zorgen over veilig gebruik? Dan is deze pagina voor jou.

## Kan ik Ethereum Classic (ETC) op dezelfde manier gebruiken als Ethereum (ETH)? {#can-i-use-etc-like-eth}

Ja, voor de eindgebruiker werkt Ethereum Classic vrijwel precies zoals Ethereum. Je moet alleen zorgen dat de wallet, app, exchange of andere dienst die je gebruikt Classic ondersteunt.

Technisch lijkt Ethereum Classic sterk op Ethereum, en de twee delen een flinke hoeveelheid gebruikershandleidingen, tutorials en uitleg die voor beide ketens gelden. Daarom zijn de [communityhandleidingen op Ethereum.org](https://ethereum.org/en/learn/) een aanrader.

Je kunt MetaMask ook met Ethereum Classic gebruiken.

## Hoe gebruik ik ETC met MetaMask? {#how-do-i-use-etc-with-metamask}

Je voegt Ethereum Classic aan MetaMask toe via de website [ChainList.org](https://chainlist.org/chain/61). Wil je MetaMask handmatig instellen op een eigen Ethereum Classic RPC-node, bekijk dan de handleiding over [MetaMask](/using-metamask-with-etc/).

## Waarom zie ik mijn ETC niet als ik een hardwarewallet met MetaMask gebruik? {#hardware-wallet-etc-missing-in-metamask}

Een [bekend probleem](https://github.com/MetaMask/metamask-extension/issues/16272) in MetaMask, open sinds 2022-10-25, is dat het ETC die met Ledger Live (en sommige andere hardwarewallets) is aangemaakt niet herkent. Je omzeilt dit door de ETC vanuit Ledger Live naar de MetaMask-wallet te sturen die je met hetzelfde apparaat hebt ingesteld.

## Ik heb per ongeluk ETC naar mijn ETH-adres gestuurd. Hoe krijg ik het terug? {#recover-etc-sent-to-an-eth-address}

Stap 1: maak je geen zorgen. Zolang je het naar een account hebt gestuurd dat jij beheert of hebt aangemaakt, kun je je geld waarschijnlijk terugkrijgen.

Afhankelijk van de software of exchange die je gebruikt, zijn er verschillende manieren om het terug te halen, dus ze staan hier niet allemaal. Zoek online op "[naam van de dienst] recover lost ETC". Misschien moet je contact opnemen met de klantenservice van de dienst die je gebruikt.

Bijvoorbeeld [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-).

## Waarom mislukt mijn transactie met MetaMask? {#why-is-my-metamask-transaction-failing}

Om te voorkomen dat transacties meerdere keren worden aangemaakt, bevat elke Ethereum Classic-transactie een getal, de nonce, dat met elke verzonden transactie met één omhooggaat.

Soms, vooral als je een transactie met lage gaskosten verstuurt, blijft je transactie in de mempool hangen. MetaMask kan dan de verkeerde nonce instellen voor de transacties die volgen.

Je dwingt MetaMask de juiste nonce te gebruiken door de nonce van je laatste geslaagde transactie op [Blockscout](https://etc.blockscout.com/) op te zoeken, er 1 bij op te tellen en [de nonce handmatig in MetaMask in te stellen](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/). Het veld voor een eigen nonce staat standaard uit, en de pagina van MetaMask laat zien hoe je het aanzet.

## Hoe bekijk ik mijn Ethereum Classic-transacties? {#how-to-view-my-transactions}

De populairste en meest complete explorer voor Ethereum Classic is [Blockscout](https://etc.blockscout.com/), maar in de sectie [block explorers](/explorers/) staan ook verschillende alternatieven.

::see-also{ids="blockscout"}

## Hoe kom ik aan ETC? {#how-can-i-get-etc}

Ethereum Classic staat op vrijwel elke grote [exchange](/exchanges/) voor cryptovaluta, waar je ETC kunt kopen met fiatgeld of kunt ruilen tegen andere cryptovaluta.

Heb je een redelijk moderne videokaart, dan kun je het ook zelf [minen](/mining/).

## Welke wallet raden jullie aan voor Ethereum Classic? {#which-wallet-to-use}

Er zijn veel soorten wallets, afhankelijk van waarvoor je ze gebruikt. Bekijk de sectie [wallets](/wallets/) voor meer informatie.

## Welke apps draaien er op het Ethereum Classic-netwerk? {#what-apps-run-on-etc}

Van alles, van gecentraliseerde exchanges tot DEX'en, DeFi, NFT's, cross-chain bridges en meer. Kijk in de sectie [diensten](/services/) voor meer.

## Heeft Ethereum Classic DeFi? {#does-ethereum-classic-have-defi}

Ja. Op Ethereum Classic bestaat een klein maar groeiend ecosysteem voor decentrale financiën. Zie de app-categorie [financiën](/apps/) voor het laatste nieuws.

## Kan ik mijn ETC staken? {#can-i-stake-my-etc}

Nee, in elk geval niet zoals op een Proof of Stake-blockchain. ETC is een Proof of Work-blockchain, dus je beveiligt het netwerk alleen door te minen, niet door te staken.

Er zijn wel [leenprotocollen](/apps/) waarmee je je ETC kunt uitlenen tegen rendement, maar die maken geen deel uit van het Ethereum Classic-protocol zelf en brengen tegenpartijrisico met zich mee.

## Ik hoorde dat Ethereum Classic een 51%-aanval heeft gehad. Is het veilig om te gebruiken? {#is-etc-safe-after-51-attacks}

In 2020 had Ethereum Classic een historisch lage hashrate, wat leidde tot een reeks 51%-aanvallen. Vermoedelijk huurden de aanvallers hashrate en vielen ze exchanges aan met double-spend-aanvallen. Die verloren in totaal ongeveer $10m aan ETC.

Daarop hebben de Ethereum Classic-clients en het bredere ecosysteem een aantal tegenmaatregelen ingevoerd, zoals langere bevestigingstijden op exchanges, ECIP-1099 en MESS. Sinds die maatregelen er zijn, zijn er geen 51%-aanvallen meer geweest.

Bovendien werd ETC na de overstap van Ethereum naar Proof of Stake in 2022 de grootste keten die met GPU's te minen is, en steeg de hashrate sinds de laatste 51%-aanval met een factor 50 tot 100. Daardoor is het uiterst onwaarschijnlijk dat er genoeg hashrate te huur is voor een nieuwe 51%-aanval, en zelfs dan zou het onbetaalbaar duur zijn, zonder enige garantie op succes.

Zoals bij alle Proof of Work-blockchains hoort de mogelijkheid van 51%-aanvallen bij het ontwerp van het protocol. Naarmate de tijd verstrijkt en Ethereum Classic niet meer op deze manier wordt aangevallen, kunnen belanghebbenden er steeds zekerder van zijn dat 51%-aanvallen tot het verleden behoren.

Hoe dan ook heeft het financieel geen zin voor 51%-aanvallers om kleine houders aan te vallen, en ze kunnen je ETC niet "stelen". Meestal richten ze zich op exchanges door opnames dubbel uit te geven. Exchanges hebben deze relatief kleine aanvallen tot nu toe kunnen opvangen en hebben de beschreven tegenmaatregelen ingevoerd.

MESS staat niet meer standaard aan. [[ecip-1110]] zette het in Core-Geth uit bij de upgrade [[spiral]], blok 19,250,000 op 2024-02-05.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## Waarom duurt het zo lang om ETC te storten? {#how-many-confirmations}

Na de 51%-aanvallen van 2020 stelden sommige exchanges lange stortingstijden in voor Ethereum Classic, en op 2020-08-08 verhoogde Coinbase de bevestigingstijd voor ETC tot ongeveer twee weken. Lange wachttijden beschermen een exchange tegen double spends, maar gebruikers wachten langer voordat hun storting is bijgeschreven.

De hashrate van ETC is sinds die aanvallen met een factor 50 tot 100 gegroeid, wat exchanges de ruimte geeft om minder bevestigingen te vragen.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## Wat is een blockchain? {#what-is-a-blockchain}

Een blockchain is een bijzonder soort gedistribueerde database. De belangrijkste eigenschap van blockchains is dat niemand ze beheert! Er is niemand die iedereen moet vertrouwen om hem te beheren. Daarom heten ze trustless. Gebruikers dienen taken in als _transacties_, die worden gebundeld in _blokken_, die aan elkaar worden gekoppeld tot _ketens_.

- [How does a blockchain work - Simply Explained](https://youtu.be/SSo_EIwHSd4)
- [Blockchain In 7 Minutes](https://youtu.be/yubzJw0uiE4)
- [Blockchain Technology for Dummies - Blockchain Explained Simply](https://youtu.be/2yJqjTiwpxM)
- [Blockchain Explained](https://youtu.be/QphJEO9ZX6s)

## Wat is ether? {#what-is-ether}

Ether is de eigen cryptovaluta van Ethereum Classic, op exchanges verhandeld onder de ticker ETC. Nieuwe ether ontstaat als beloning voor miners, die de transacties en berekeningen op de EVM van Ethereum Classic valideren.

Ether en ETC staan voor de eigen cryptovaluta waarmee je betaalt voor taken zoals het installeren van nieuwe smart contracts.
[What is Ether and Ethereum?](https://youtu.be/fjnovGRQrRE)

## Wat is gas? {#what-is-gas}

Gas is de eenheid die meet hoeveel rekenwerk een transactie nodig heeft, bijvoorbeeld voor het deployen van een smart contract. Elke transactie betaalt haar gas in ETC. Dat ontmoedigt spam en verdeelt de middelen van het netwerk.

- [Ethereum Gas Explained](https://youtu.be/hQ78FVSv-vs)
- [Ether vs Gas difference | Programmer explains](https://youtu.be/cZ0rYWJzeow)
- [Gas Price and Transaction Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
