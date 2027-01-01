---
title: MetaMask gebruiken met ETC
summary: Zo voeg je het Ethereum Classic-netwerk (chain ID 61) aan MetaMask toe via Chainlist of als eigen netwerk, en bewaar je daarna ETC en gebruik je ETC-apps.
translation: machine
---

Open Netwerken in MetaMask en voeg een aangepast netwerk toe. Kies een werkende mainnet-RPC uit de lijst en controleer de gegevens voordat je opslaat. De schermafbeeldingen zijn uit 2021.

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (optioneel): `ETC`
- Block Explorer URL (optioneel): `https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> Dit artikel is [gemaakt door Etherplan](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/). Meer tutorials, theorie en begrippen rond Ethereum Classic en cryptovaluta vind je op [etherplan.com](https://etherplan.com).

## Stap 1: log in op MetaMask

De eerste stap is inloggen om je MetaMask te ontgrendelen.

![Stap 1](./01.png)

## Stap 2: bekijk het beginscherm

Je ziet je gewone beginscherm. In dit geval is het standaardnetwerk Ethereum (ETH) en wordt je account zoals gewoonlijk getoond. Als je andere netwerken gebruikt, verschijnen die als standaard wanneer je MetaMask ontgrendelt, als je ze het laatst hebt gebruikt.

Bij mij staat Ethereum als beginnetwerk, en heb ik een saldo van nul op mijn ETH-account `0x48c1...EfF3`.

![Stap 2](./02.png)

## Stap 3: open het keuzemenu met netwerken

De volgende stap is het keuzemenu met netwerken openen. Dat doe je door op de balk te klikken waarin je het standaardnetwerk ziet.

Zoals hierboven te zien is, bestaat de standaardlijst uit het Ethereum-mainnet en de populairste testnets.

"Local Host 8545" is een verbinding met een Ethereum-node, als je die op je eigen computer draait.

"Custom RPC" is de optie om eigen netwerken toe te voegen, in dit geval ETC.

"RPC" staat voor "remote procedure call", de term voor het protocol waarmee programma's op de ene machine programma's op andere machines aanroepen.

![Stap 3](./03.png)

## Stap 4: kies Custom RPC

De volgende stap is dus op "Custom RPC" klikken.

![Stap 4](./04.png)

## Stap 5: bekijk het formulier voor een nieuw netwerk

Nadat je "Custom RPC" hebt gekozen, zie je het formulier om een netwerk toe te voegen. Bovenaan staat een beveiligingsmelding, en er zijn vijf lege velden om het nieuwe netwerk in te vullen dat je wilt gebruiken:

- Network Name: de naam van het netwerk dat je wilt toevoegen.
- New RPC URL: een URL voor de RPC van het netwerk dat je wilt toevoegen.
- Chain ID: het ID om transacties naar het netwerk te sturen dat je wilt toevoegen.
- Currency Symbol (optioneel): het muntsymbool van het netwerk dat je wilt toevoegen. "ETH" is bijvoorbeeld het symbool van Ethereum, en "ETC" dat van Ethereum Classic.
- Block Explorer URL (optioneel): MetaMask heeft per netwerk links naar blockchain explorers om de geschiedenis van accounts, nieuw verzonden transacties en saldo's te bekijken, dus hier voeg je een block explorer toe voor het netwerk dat je wilt toevoegen.

![Stap 5](./05.png)

## Stap 6: vul de gegevens van het Ethereum Classic-netwerk in

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (optioneel): `ETC`
- Block Explorer URL (optioneel): `https://etc.blockscout.com`

## Stap 7: bekijk Ethereum Classic in het keuzemenu met netwerken

Zodra ETC is toegevoegd, zie je in het keuzemenu dat het aan de lijst met netwerken is toegevoegd.

![Stap 7](./07.png)

## Stap 8: je ziet hetzelfde account, maar op ETC

Als je naar je account gaat, zie je dat het hetzelfde is als je ETH-account. Bij mij is het hetzelfde account `0x48c1...EfF3`.

Dat komt doordat ETH en ETC dezelfde accountindeling gebruiken, dus accounts op Ethereum zijn ook op Ethereum Classic te gebruiken.

Je herinnert je misschien dat ik een saldo van nul op mijn ETH-account had, maar nu is er op hetzelfde account een saldo van 1 ETC te zien, op Ethereum Classic. Dat komt doordat ik voor deze demonstratie 1 ETC naar dit account op het Ethereum Classic-netwerk heb gestuurd.

Merk ook op dat het ETC-netwerk nu in de netwerkbalk staat, en dat het saldo nu met het symbool "ETC" wordt getoond.

![Stap 8](./08.png)

## Stap 9: je kunt met hetzelfde account terug naar Ethereum

Omdat beide netwerken dezelfde accountindeling gebruiken, kun je terug naar het Ethereum-mainnet en zie je je ETH-account weer met hetzelfde nummer.

![Stap 9](./09.png)

## Stap 10: je kunt met hetzelfde account terug naar Ethereum Classic

Om het ETC-netwerk te gebruiken, kies je in het keuzemenu gewoon weer Ethereum Classic, en dan zie je je ETC-saldo's weer.

![Stap 10](./10.png)

//

Ik wens je veel succes met beleggen in en gebruiken van ETC!

---

**Code is Law**

## Huidige netwerkgegevens

De schermafbeeldingen hierboven zijn van maart 2021, en de menu's van MetaMask zijn sindsdien veranderd. De supportpagina's van MetaMask beschrijven nu twee routes. De ene is "Add a custom network" onder Networks. De andere is de wallet verbinden op Chainlist en op "Add Chain" klikken. MetaMask merkt op dat het de gegevens van Chainlist niet beheert, dus controleer de details voordat je goedkeurt. De vermelding voor Ethereum Classic op Chainlist gebruikt chain ID 61 (0x3d) en het symbool ETC, en noemt https://etc.blockscout.com als Blockscout-explorer. Het oudere adres blockscout.com/etc/mainnet uit stap 6 is daarheen verhuisd. Netwerken die in de extensie zijn toegevoegd, worden niet gesynchroniseerd met MetaMask Mobile, dus voeg ETC op elk apparaat toe.
