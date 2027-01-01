---
title: Een lokaal devnet draaien
summary: Zo draai je tijdens het ontwikkelen een private Ethereum Classic-keten op je eigen computer, met Core-Geth en een ETC-genesis of met Anvil en Hardhat ingesteld op de Shanghai-regels die overeenkomen met de Spiral-upgrade van het mainnet.
translation: machine
---

Een devnet is een keten die alleen op jouw computer draait. Blokken komen zo snel als je wilt, accounts beginnen met zoveel test-ETC als je ze geeft, en je kunt de hele keten verwijderen en opnieuw beginnen. Gebruik er een terwijl je contracten schrijft en test, en ga daarna vóór een release op het mainnet naar het openbare [[mordor|Mordor]]-testnet.

Het enige wat goed moet zijn, is de regelset. Een devnet met nieuwere Ethereum-regels dan die van ETC accepteert code die het mainnet weigert. We hebben de opstellingen hieronder op 2026-11-23 gecontroleerd.

## Welke regels het mainnet gebruikt

Het ETC-mainnet draait op [[spiral]], [[ecip-1109]], actief geworden bij blok 19,250,000 op 2024-02-05. Spiral bracht de executiewijzigingen van de Shanghai-upgrade van Ethereum, waaronder de opcode `PUSH0`, en liet `PREVRANDAO` (EIP-4399) en withdrawals (EIP-4895) weg ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). De nieuwste upgrade in de lijst met netwerkupgrades is Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). [[olympia]] is nog een concept zonder activeringsblok.

ETC heeft de EIP-1559-feemarkt nooit overgenomen. [[mystique]] liet EIP-1559 en de opcode `BASEFEE` (EIP-3198) weg omdat ze botsen met het monetaire beleid van ETC ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). Een contract dat `block.basefee` uitleest, faalt op ETC.

De dichtstbijzijnde Ethereum-instelling is dus Shanghai, zonder de base fee. Compileer met Shanghai als EVM-doel. De Solidity-compiler en Foundry gebruiken standaard nieuwere doelen (momenteel Osaka en Prague), waarvan de opcodes `MCOPY`, `TSTORE` en `TLOAD` niet bestaan op ETC ([Solidity-documentatie](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [Foundry-documentatie](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth met een ETC-genesis

[[core-geth]] is de client die de regels van ETC precies volgt, dus een private Core-Geth-keten is het meest getrouwe devnet. De twee ingebouwde ontwikkelmodi komen niet overeen met het mainnet. In v1.12.23 start `geth --dev` een Proof-of-Authority-keten op de Shanghai-regels van Ethereum van na de Merge, inclusief base fee, en `geth --dev.pow` start een Proof-of-Work-keten op regels in ETC-stijl die bij Istanbul stoppen, waardoor die `PUSH0` weigert. Geen van beide heeft een ETC-mainnetmodus. Een keten uit je eigen genesisbestand wel.

Sla dit op als `etc-dev.json`. Het schakelt elke ETC-upgrade tot en met Spiral in bij blok 0, betaalt de blokbeloning van ETC uit en voorziet één account van 1.000 test-ETC. Het adres is het eerste standaardtestaccount van Foundry en Hardhat, dus hun tools hebben de sleutel al.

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

De fork-instellingen zijn die welke `geth dumpgenesis --mordor` voor Mordor afdrukt, met elk blok op 0 gezet. Zet de netwerk-ID niet in het bestand, maar geef die mee op de opdrachtregel. Met een netwerk-ID in het config-blok schreef v1.12.23 de genesis en crashte daarna bij het starten, elke keer dat we het probeerden.

Schrijf de genesis en start daarna de node met mining aan en zonder peers.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` zorgt dat de node het Proof of Work niet meer controleert, wat blokken goedkoop houdt. De miner bouwt vóór het eerste blok nog steeds een Ethash-dataset van ongeveer 1 GB op, en op onze machine kwam blok 1 na ongeveer anderhalve minuut. Daarna minede de node elke paar seconden een blok en betaalde 5 ETC aan de etherbase, de beloning van het eerste ETC-tijdperk. Richt een wallet of deploymenttool op `http://127.0.0.1:8545` met chain ID 1337.

We hebben deze commando's uitgevoerd met Core-Geth v1.12.23 op Linux en de regels gecontroleerd door opcodes af te tasten. `PUSH0` werkte, en `BASEFEE`, `TLOAD`, `MCOPY` en `BLOBHASH` werden geweigerd, net als op het mainnet. De eigen [handleiding voor private netwerken](https://etclabscore.github.io/core-geth/tutorials/private-network/) van Core-Geth behandelt opstellingen met meerdere nodes en gebruikt fork-instellingen in Ethereum-stijl.

## Anvil en Hardhat

Lokale simulators starten in een seconde en worden tussen testruns gereset, wat past bij unittests. Geen van beide heeft een ETC-modus, dus stel de hard fork in op Shanghai en de chain ID op 61.

```bash
anvil --hardfork shanghai --chain-id 61
```

We hebben dit uitgevoerd met Anvil 1.8.6. Het meldde chain ID 61 en weigerde de Cancun-opcodes. Zonder `--hardfork` draait Anvil de nieuwste Ethereum-regels, waarin `TLOAD` en `MCOPY` werken ([Anvil-referentie](https://getfoundry.sh/anvil/reference/)). De chain ID verandert alleen wat de node meldt en hoe transacties worden ondertekend, niet de regels.

Hardhat gebruikt dezelfde twee instellingen in zijn netwerkconfiguratie. De hard fork is standaard Osaka in Hardhat 3 en Prague in Hardhat 2 ([Hardhat-configuratie](https://hardhat.org/docs/reference/configuration)). We hebben dit uit de documentatie overgenomen en niet uitgevoerd.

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

Beide simulators behouden EIP-1559 onder Shanghai. Blokken hebben een base fee, `BASEFEE` werkt en transacties van type 2 worden geaccepteerd, en niets daarvan geldt op ETC. Een test die hier slaagt en `block.basefee` of EIP-1559-velden aanraakt, faalt op het mainnet. Draai dezelfde tests tegen het Core-Geth-devnet of Mordor voordat je deployt.

## Hyperledger Besu

Besu heeft jarenlang ETC gedraaid, maar geen enkele huidige release doet dat. Besu 26.2.0 verwijderde ETC en Mordor, samen met elke ETC-hard fork ([release notes](https://github.com/besu-eth/besu/releases/tag/26.2.0)), en 26.8.1 liet zijn `dev`-netwerk vallen ([release notes](https://github.com/besu-eth/besu/releases/tag/26.8.1)). De [[besu-etc-plugin|Besu ETC Plugin]] voegt het ETC-mainnet en Mordor weer toe aan Besu ([README](https://github.com/besu-etc/besu-etc-plugin)) en beschrijft geen ontwikkelnetwerk. Gebruik voor een ETC-devnet Core-Geth.
