---
title: Pokretanje lokalne razvojne mreže
summary: Kako tijekom razvoja na vlastitom računalu pokrenuti privatni lanac Ethereum Classica, s Core-Gethom i ETC genesisom ili s Anvilom i Hardhatom postavljenima na pravila Shanghai, koja odgovaraju nadogradnji Spiral na mainnetu.
translation: machine
---

Razvojna mreža (devnet) lanac je koji radi samo na vašem računalu. Blokovi stižu brzinom koju želite, računi počinju s onoliko testnog ETC-a koliko im date, a cijeli lanac možete izbrisati i početi iznova. Koristite je dok pišete i testirate ugovore, a zatim prije izdanja na mainnetu prijeđite na javnu testnu mrežu [[mordor|Mordor]].

Jedino što morate pogoditi jest skup pravila. Razvojna mreža koja primjenjuje novija Ethereumova pravila od ETC-ovih prihvatit će kod koji mainnet odbija. Postavke u nastavku provjerili smo 2026-11-23.

## Koja pravila primjenjuje mainnet

Mainnet ETC-a nalazi se na nadogradnji [[spiral]], [[ecip-1109]], aktiviranoj u bloku 19.250.000 dana 2024-02-05. Spiral je uveo izvršne izmjene Ethereumove nadogradnje Shanghai, među njima opkod `PUSH0`, a izostavio `PREVRANDAO` (EIP-4399) i povlačenja (EIP-4895) ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). Najnovija nadogradnja na popisu mrežnih nadogradnji je Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). [[olympia]] je još nacrt bez bloka aktivacije.

ETC nikada nije preuzeo tržište naknada EIP-1559. [[mystique]] je izostavio EIP-1559 i opkod `BASEFEE` (EIP-3198) jer su u sukobu s monetarnom politikom ETC-a ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). Ugovor koji čita `block.basefee` na ETC-u ne uspijeva.

Najbliža Ethereumova postavka stoga je Shanghai, bez osnovne naknade. Kompilirajte s EVM ciljem Shanghai. Solidityjev kompajler i Foundry prema zadanim postavkama ciljaju novije verzije (danas Osaka i Prague), čiji opkodovi `MCOPY`, `TSTORE` i `TLOAD` ne postoje na ETC-u ([dokumentacija Solidityja](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [dokumentacija Foundryja](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth s ETC genesisom

[[core-geth]] je klijent koji točno slijedi pravila ETC-a, pa je privatni Core-Geth lanac najvjernija razvojna mreža. Njegova dva ugrađena razvojna načina rada ne odgovaraju mainnetu. U verziji v1.12.23 naredba `geth --dev` pokreće lanac s dokazom autoriteta na Ethereumovim pravilima Shanghai nakon The Mergea, uključujući osnovnu naknadu, a `geth --dev.pow` pokreće lanac s dokazom rada na pravilima nalik ETC-ovima koja staju kod Istanbula, pa odbija `PUSH0`. Nijedan nema način rada za ETC mainnet. To omogućuje tek lanac iz vlastite genesis datoteke.

Spremite ovo kao `etc-dev.json`. Datoteka uključuje sve nadogradnje ETC-a do Spirala u bloku 0, isplaćuje ETC-ovu nagradu za blok i jednom računu dodjeljuje 1.000 testnog ETC-a. Adresa je prvi zadani testni račun Foundryja i Hardhata, pa njihovi alati već imaju njegov ključ.

```json
{
  "config": {
    "chainId": 1337,
    "eip2FBlock": 0, "eip7FBlock": 0, "eip150Block": 0, "eip155Block": 0,
    "eip160Block": 0, "eip161FBlock": 0, "eip170FBlock": 0,
    "eip100FBlock": 0, "eip140FBlock": 0, "eip198FBlock": 0, "eip211FBlock": 0,
    "eip212FBlock": 0, "eip213FBlock": 0, "eip214FBlock": 0, "eip658FBlock": 0,
    "eip145FBlock": 0, "eip1014FBlock": 0, "eip1052FBlock": 0,
    "eip152FBlock": 0, "eip1108FBlock": 0, "eip1344FBlock": 0, "eip1884FBlock": 0,
    "eip2028FBlock": 0, "eip2200FBlock": 0,
    "eip2565FBlock": 0, "eip2718FBlock": 0, "eip2929FBlock": 0, "eip2930FBlock": 0,
    "eip3541FBlock": 0, "eip3529FBlock": 0,
    "eip3651FBlock": 0, "eip3855FBlock": 0, "eip3860FBlock": 0, "eip6049FBlock": 0,
    "ecip1017FBlock": 0, "ecip1017EraRounds": 5000000,
    "ecip1099FBlock": 0,
    "disposalBlock": 0,
    "ethash": {}
  },
  "nonce": "0x0000000000000042",
  "timestamp": "0x0",
  "extraData": "0x",
  "gasLimit": "0x1c9c380",
  "difficulty": "0x1",
  "mixHash": "0x0000000000000000000000000000000000000000000000000000000000000000",
  "coinbase": "0x0000000000000000000000000000000000000000",
  "alloc": {
    "0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266": { "balance": "0x3635c9adc5dea00000" }
  }
}
```

Postavke forkova jednake su onima koje `geth dumpgenesis --mordor` ispisuje za Mordor, uz sve blokove postavljene na 0. ID mreže izostavite iz datoteke i proslijedite ga u naredbenom retku. S ID-em mreže unutar bloka config, v1.12.23 je zapisao genesis, a zatim se pri svakom našem pokušaju pokretanja srušio.

Zapišite genesis, a zatim pokrenite čvor s uključenim rudarenjem i bez peerova.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

Opcija `--fakepow` zaustavlja provjeru dokaza rada u čvoru, pa blokovi ostaju jeftini. Rudar i dalje gradi Ethash skup podataka od oko 1 GB prije prvog bloka, i na našem je računalu blok 1 stigao nakon otprilike minute i pol. Poslije toga čvor je rudario blok svakih nekoliko sekundi i isplaćivao 5 ETC na adresu etherbase, što je nagrada prve ETC ere. Usmjerite novčanik ili alat za postavljanje ugovora na `http://127.0.0.1:8545` s chain ID-em 1337.

Ove smo naredbe izvršili s Core-Gethom v1.12.23 na Linuxu i provjerili pravila isprobavanjem opkodova. `PUSH0` je radio, a `BASEFEE`, `TLOAD`, `MCOPY` i `BLOBHASH` bili su odbijeni, kao na mainnetu. Core-Gethov [tutorijal o privatnoj mreži](https://etclabscore.github.io/core-geth/tutorials/private-network/) obrađuje postavke s više čvorova i koristi postavke forkova u Ethereumovu stilu.

## Anvil i Hardhat

Lokalni simulatori pokreću se za sekundu i resetiraju između testiranja, što odgovara jediničnim testovima. Nijedan nema ETC način rada, pa postavite hardfork na Shanghai, a chain ID na 61.

```bash
anvil --hardfork shanghai --chain-id 61
```

Ovo smo pokrenuli s Anvilom 1.8.6. Prijavio je chain ID 61 i odbio opkodove iz Cancuna. Bez opcije `--hardfork` Anvil primjenjuje najnovija Ethereumova pravila, na kojima `TLOAD` i `MCOPY` rade ([Anvilova referenca](https://getfoundry.sh/anvil/reference/)). Chain ID mijenja samo ono što čvor prijavljuje i način potpisivanja transakcija, ne i pravila.

Hardhat prima iste dvije postavke u svojoj mrežnoj konfiguraciji. Zadani mu je hardfork Osaka u Hardhatu 3 i Prague u Hardhatu 2 ([Hardhatova konfiguracija](https://hardhat.org/docs/reference/configuration)). To smo preuzeli iz dokumentacije i nismo pokretali.

```js
// hardhat.config.js, Hardhat 3
export default {
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
      hardfork: "shanghai",
      chainId: 61,
    },
  },
  solidity: { version: "0.8.30", settings: { evmVersion: "shanghai" } },
};
```

Oba simulatora pod pravilima Shanghai zadržavaju EIP-1559. Blokovi nose osnovnu naknadu, `BASEFEE` radi i prihvaćaju se transakcije tipa 2, a ništa od toga ne vrijedi na ETC-u. Test koji ovdje prolazi i dira `block.basefee` ili polja iz EIP-1559 na mainnetu ne uspijeva. Prije postavljanja ugovora iste testove pokrenite na Core-Geth razvojnoj mreži ili na Mordoru.

## Hyperledger Besu

Besu je godinama podržavao ETC, ali nijedno trenutačno izdanje to više ne čini. Besu 26.2.0 uklonio je ETC i Mordor, zajedno sa svim ETC hard forkovima ([napomene uz izdanje](https://github.com/besu-eth/besu/releases/tag/26.2.0)), a 26.8.1 ukinuo je svoju mrežu `dev` ([napomene uz izdanje](https://github.com/besu-eth/besu/releases/tag/26.8.1)). [[besu-etc-plugin|Besu ETC Plugin]] vraća ETC mainnet i Mordor u Besu ([README](https://github.com/besu-etc/besu-etc-plugin)) i ne opisuje razvojnu mrežu. Za ETC razvojnu mrežu koristite Core-Geth.
