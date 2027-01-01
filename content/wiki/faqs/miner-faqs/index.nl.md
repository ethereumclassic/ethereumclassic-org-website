---
title: Veelgestelde vragen voor miners
summary: Veelgestelde vragen voor wie de Proof of Work-blockchain Ethereum Classic wil minen.
translation: machine
---

> Vind je hier geen antwoord op je vraag? Vraag het dan op de [Discord](/channels/)-server van de ETC-community. Vooral het kanaal `#trading` op de ETC Discord is interessant.

Ben je miner of wil je leren hoe je ETC kunt minen? Dan is deze pagina voor jou.

## Welke hardware heb ik nodig om ETC te minen? {#what-hardware-do-i-need-to-mine-etc}

De twee belangrijkste soorten hardware om Ethereum Classic te minen zijn GPU's en ASIC's, en binnen elke soort zijn er veel opties. Een korte handleiding om te kiezen vind je in de sectie [mininghardware](/mining-hardware-guide/).

## Met welke software kan ik ETC minen? {#what-software-can-i-use-to-mine-etc}

Afhankelijk van je besturingssysteem zijn er een aantal opties. Bekijk de [miningsoftware](/mining-software/) om de juiste tools voor jou te vinden. Online vind je ook videotutorials als je zoekt op "How to mine Ethereum Classic".

## Ik minede eerder ETH. Wat moet ik doen om over te stappen op ETC? {#switching-from-mining-eth}

Ethereum stopte met proof-of-work-mining bij de Merge op 2022-09-15. ETC gebruikt Etchash, een versie van Ethash met een verdubbelde epochlengte (ECIP-1099, actief vanaf blok 11,700,000). Dezelfde GPU's en ASIC's werken dus, en overstappen betekent je miner naar een pool laten wijzen die ETC ondersteunt.

## Wat is een miningpool? {#what-is-a-mining-pool}

Ethereum Classic heeft een hoge hashrate, dus de kans is heel klein dat een kleine solominer zelf een blok vindt. Daarom sluiten solominers zich meestal aan bij een miningpool, tenzij ze een grote miningoperatie hebben. Zo krijgen ze kleinere maar regelmatigere beloningen, naar verhouding van de hashrate die ze leveren.

## Welke miningpools ondersteunen ETC? {#which-mining-pools-support-etc}

Een lijst van pools die Ethereum Classic ondersteunen vind je in de sectie [miningpools](/mining-pools/), en cijfers over de omvang van die pools in de sectie [netwerkmonitors](/network-monitors/).

## Welke miningpool is het beste? {#which-mining-pool-is-best}

Zoek een pool met lage kosten die groot genoeg is om redelijk regelmatig blokken te vinden. Je hoeft niet per se bij de grootste pool te gaan, want hashrate spreiden over verschillende pools helpt Ethereum Classic decentraal te houden.

## Is het winstgevend om ETC te minen? {#is-it-profitable-to-mine-etc}

Het grootste deel van de hashrate van ETC komt nu van Etchash-ASIC's, die veel efficiënter minen dan GPU's. Of minen loont, hangt af van de efficiëntie en schaal van je hardware, en vooral van wat je voor stroom betaalt.

Sommige gebruikers minen bewust met verlies, omdat ze zo "verse" ETC krijgen voor transacties zonder herkomst.

::see-also{ids="is-etchash-asic-resistant ecip-1099"}

## Wat is het miningalgoritme van Ethereum Classic? {#which-mining-algorithm}

Ethereum Classic gebruikt het miningalgoritme [Etchash](https://github.com/eth-classic/etchash), een versie van Ethash van Ethereum die de epochlengte verdubbelt, zodat de DAG half zo snel groeit ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), actief sinds de upgrade Thanos bij blok 11,700,000 op 2020-11-28). Hardware waarmee vóór de Merge ETH werd gemined, kan ook ETC minen.

## Wat is de blokbeloning van Ethereum Classic? {#what-is-the-block-reward}

De belangrijkste inkomstenbron van miners is de vaste basisbeloning uit ECIP-1017. Elke 5 miljoen blokken daalt de beloning met 20%, vergelijkbaar met de halving van Bitcoin, en sinds blok 25,000,001 op 2026-07-22 is ze 1,6384 ETC per blok.

Er zijn nog 3 andere inkomstenbronnen waar miners rekening mee moeten houden als ze hun winstgevendheid berekenen. Die hangen grotendeels af van het gebruik van het netwerk:

- Transactiekosten
- Uncle-rate
- MEV (Miner Extractable Value)

## Is het miningalgoritme van Ethereum Classic ASIC-bestendig? {#is-etchash-asic-resistant}

Ethash is oorspronkelijk ontworpen om geheugenintensief te zijn, met als doel het gebruik van ASIC's (zoals die voor het SHA256-algoritme van Bitcoin) onrendabel te maken.

Na verloop van tijd werd duidelijk dat [ASIC-bestendigheid niet bestaat](https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/). Uiteindelijk geeft elk miningalgoritme dat winstgevend is chipontwerpers een prikkel om optimalisaties voor juist dat algoritme te bedenken, en dat gebeurde ook bij Ethash (en ging over op Etchash).

Etchash-ASIC's worden nu door verschillende fabrikanten verkocht. De Antminer E9-serie van [[bitmain|Bitmain]] kwam in juli 2022 op de markt, en [[jasminer|Jasminer]] maakt de X4- en X16-serie. Ze verbruiken bij dezelfde hashrate minder stroom dan een GPU.

::see-also{ids="ecip-1099 is-it-profitable-to-mine-etc"}

## Welk percentage van de blokbeloning van ETC gaat naar miners? {#how-much-reward-goes-to-miners}

100%. Anders dan bij veel andere projecten, waar een deel van de blokbeloning naar een centrale schatkist gaat, blijft ETC hierin volledig neutraal. In 2021 wees de ETC-community een [schatkistvoorstel](https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098) van die soort af.

::see-also{ids="ecip-1098 ecip-1017"}

## Stapt Ethereum Classic over op SHA3 als miningalgoritme? {#is-etc-switching-to-sha3}

Nee. ECIP-1049, het voorstel uit 2019 om het miningalgoritme van ETC te vervangen door Keccak-256 (SHA3), is ingetrokken.

Voordat Ethereum overstapte op Proof of Stake, was er een lopende discussie over een overstap van ETC naar SHA3, deels als verdediging tegen "The Flood", de sluimerende hashrate die na de Merge voor een 51%-aanval op de keten gebruikt zou kunnen worden.

Sinds The Merge is ETC niet aangevallen, maar juist de "apex predator" geworden van de Ethash-familie van miningalgoritmen, waardoor een 51%-aanval veel moeilijker is. Een overstap naar een volledig nieuw SHA3-algoritme zou die veilige positie opofferen, en de discussie wordt niet meer actief gevoerd.

::see-also{ids="ecip-1049"}

## Stapt ETC in de toekomst over op Proof of Stake? {#will-etc-switch-to-proof-of-stake}

Technisch is elke wijziging aan Ethereum Classic *mogelijk*, maar een overstap naar Proof of Stake is in de praktijk onhoudbaar, want er is consensus ontstaan over de superioriteit van Proof of Work als het om censuurbestendigheid gaat. Elk voorstel om Proof of Stake op Ethereum Classic in te voeren zou eerst worden weggehoond, en als het in de clientcode werd doorgedrukt, zou het een chain split veroorzaken met twee ketens als gevolg. Wat er ook gebeurt, er blijft een versie van Ethereum Classic op Proof of Work, en dat maakt pogingen om PoS in te voeren grotendeels zinloos.

Meer lees je in de sectie [Proof of Work](/why-proof-of-work/).

## Wat is een uncle? {#what-is-an-uncle}

Meerdere miners strijden om blokken aan de blockchain toe te voegen. Onvermijdelijk verliezen sommige miners die strijd. De blockchain verwijst naar de verloren blokken om de blockchain veiliger te maken. Deze verloren blokken die bijdragen aan de veiligheid van de blockchain heten _uncles_ (ooms). De term komt doordat blokken voorafgaande _ouder_blokken hebben. De verloren blokken zijn geen ouders, maar zijn wel familie van de ouders. Daarom lijken ze op ooms.

- [All About Ethereum - Uncles](https://youtu.be/iIhxtuIhT_g)
