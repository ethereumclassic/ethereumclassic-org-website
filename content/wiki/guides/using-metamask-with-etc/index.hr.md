---
title: Korištenje MetaMaska s ETC-om
summary: Kako dodati mrežu Ethereum Classic (chain ID 61) u MetaMask putem Chainlista ili ručnog unosa mreže, a zatim čuvati ETC i koristiti ETC aplikacije.
translation: machine
---

U MetaMasku otvorite mreže i dodajte prilagođenu mrežu. S popisa odaberite dostupan RPC glavne mreže i provjerite podatke prije spremanja. Snimke zaslona su iz 2021.

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (neobavezno): `ETC`
- Block Explorer URL (neobavezno): `https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> Ovaj je članak [izradio Etherplan](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/). Za više tutorijala o Ethereum Classicu, teorije i kriptovalutnih pojmova posjetite [etherplan.com](https://etherplan.com).

## 1. korak: Prijavite se u MetaMask

Prvi korak je prijava kojom otključavate MetaMask.

![1. korak](./01.png)

## 2. korak: Pogledajte početni zaslon

Vidjet ćete svoj uobičajeni početni zaslon. U ovom je slučaju zadana mreža Ethereum (ETH), a vaš će se račun prikazati kao i obično. Kad koristite druge mreže, one će se prikazivati kao zadane pri otključavanju MetaMaska ako su posljednje korištene.

Kod mene se kao početna mreža prikazuje Ethereum, a na ETH računu `0x48c1...EfF3` imam stanje nula.

![2. korak](./02.png)

## 3. korak: Otvorite padajući izbornik mreža

Sljedeći korak je otvaranje padajućeg izbornika mreža. To možete učiniti klikom na traku na kojoj vidite zadanu mrežu.

Kao što se vidi gore, zadani popis mreža čine Ethereumov mainnet i njegove najpopularnije testne mreže.

„Local Host 8545” bila bi veza s Ethereum čvorom kad biste ga pokretali na svom računalu.

„Custom RPC” je mogućnost dodavanja vlastitih mreža, u ovom slučaju ETC-a.

„RPC” znači „remote procedure call” (udaljeni poziv procedure), naziv za protokol kojim strojevi omogućuju programima da pozivaju druge programe na udaljenim strojevima.

![3. korak](./03.png)

## 4. korak: Odaberite Custom RPC

Sljedeći je korak, dakle, kliknuti na „Custom RPC”.

![4. korak](./04.png)

## 5. korak: Pogledajte obrazac za novu mrežu

Nakon odabira „Custom RPC” vidjet ćete obrazac za dodavanje mreže. Na vrhu je sigurnosna poruka, a ispod pet mogućnosti s praznim poljima za unos nove mreže koju želite koristiti:

- Network Name: naziv mreže koju želite dodati.
- New RPC URL: URL za RPC mreže koju želite dodati.
- Chain ID: identifikator za slanje i usmjeravanje transakcija na mrežu koju želite dodati.
- Currency Symbol (neobavezno): simbol valute mreže koju želite dodati. Na primjer, „ETH” je simbol Ethereuma, a „ETC” simbol Ethereum Classica.
- Block Explorer URL (neobavezno): MetaMask za svaku mrežu ima poveznice na preglednike blokova za provjeru povijesti računa, novih poslanih transakcija i stanja, pa ovdje dodajete preglednik blokova za mrežu koju želite dodati.

![5. korak](./05.png)

## 6. korak: Unesite podatke o mreži Ethereum Classic

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (neobavezno): `ETC`
- Block Explorer URL (neobavezno): `https://etc.blockscout.com`

## 7. korak: Pogledajte Ethereum Classic u padajućem izborniku mreža

Kad je ETC dodan, vidjet ćete u padajućem izborniku da se nalazi na popisu mreža.

![7. korak](./07.png)

## 8. korak: Možete vidjeti isti račun, ali na ETC-u

Ako otvorite svoj račun, primijetit ćete da je isti kao vaš ETH račun. Kod mene je to isti račun `0x48c1...EfF3`.

To je zato što ETH i ETC koriste isti format računa, pa se računi na Ethereumu mogu koristiti i na Ethereum Classicu.

Možda se sjećate da sam na ETH računu imao stanje nula, a sada se na istom računu, ali na Ethereum Classicu, vidi stanje od 1 ETC. To je zato što sam za ovu demonstraciju poslao 1 ETC na ovaj račun na mreži Ethereum Classic.

Primijetite i da se na traci mreža sada prikazuje mreža ETC, a za prikaz stanja koristi se simbol „ETC”.

![8. korak](./08.png)

## 9. korak: Možete se vratiti na Ethereum s istim računom

Budući da obje mreže koriste isti format računa, možete se vratiti na Ethereumov mainnet i ponovno vidjeti svoj ETH račun s istim brojem.

![9. korak](./09.png)

## 10. korak: Možete se vratiti na Ethereum Classic s istim računom

Za korištenje mreže ETC jednostavno ponovno odaberite Ethereum Classic u padajućem izborniku mreža, gdje ćete opet vidjeti svoja ETC stanja.

![10. korak](./10.png)

//

Želim vam uspjeh u ulaganju u ETC i njegovu korištenju!

---

**Code is Law**

## Trenutačni podaci o mreži

Gornje snimke zaslona potječu iz ožujka 2021., a izbornici MetaMaska od tada su se promijenili. Stranice podrške MetaMaska sada opisuju dva načina. Jedan je „Add a custom network” pod Networks. Drugi je povezivanje novčanika na Chainlistu i klik na „Add Chain”. MetaMask napominje da ne održava podatke Chainlista, pa provjerite pojedinosti prije odobravanja. Unos za Ethereum Classic na Chainlistu koristi chain ID 61 (0x3d) i simbol ETC, a kao Blockscout preglednik navodi https://etc.blockscout.com. Starija adresa blockscout.com/etc/mainnet iz 6. koraka preselila se ondje. Mreže dodane u proširenju ne sinkroniziraju se s MetaMask Mobileom, pa ETC dodajte na svakom uređaju.
