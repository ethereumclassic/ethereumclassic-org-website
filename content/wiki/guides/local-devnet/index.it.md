---
title: Eseguire una devnet locale
summary: Come eseguire una catena privata di Ethereum Classic sul tuo computer durante lo sviluppo, con Core-Geth e una genesi ETC oppure con Anvil e Hardhat impostati sulle regole Shanghai che corrispondono all'aggiornamento Spiral della mainnet.
translation: machine
---

Una devnet è una catena che gira solo sul tuo computer. I blocchi arrivano alla velocità che vuoi, gli account partono con tutti gli ETC di test che gli assegni, e puoi cancellare l'intera catena e ricominciare. Usane una mentre scrivi e testi i contratti, poi passa alla testnet pubblica [[mordor|Mordor]] prima di una pubblicazione sulla mainnet.

L'unica cosa da azzeccare è l'insieme delle regole. Una devnet con regole Ethereum più recenti di quelle di ETC accetterà codice che la mainnet rifiuta. Abbiamo verificato le configurazioni qui sotto il 2026-11-23.

## Quali regole applica la mainnet

La mainnet di ETC è su [[spiral]], [[ecip-1109]], attivato al blocco 19,250,000 il 2024-02-05. Spiral ha introdotto le modifiche di esecuzione dell'aggiornamento Shanghai di Ethereum, tra cui l'opcode `PUSH0`, e ha escluso `PREVRANDAO` (EIP-4399) e i prelievi (EIP-4895) ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). L'aggiornamento più recente nell'elenco degli aggiornamenti della rete è Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). [[olympia]] è ancora una bozza senza blocco di attivazione.

ETC non ha mai adottato il mercato delle commissioni di EIP-1559. [[mystique]] ha escluso EIP-1559 e l'opcode `BASEFEE` (EIP-3198) perché sono in conflitto con la politica monetaria di ETC ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). Un contratto che legge `block.basefee` fallisce su ETC.

L'impostazione Ethereum più vicina è quindi Shanghai, senza la base fee. Compila con il target EVM Shanghai. Il compilatore Solidity e Foundry usano per impostazione predefinita target più recenti (oggi Osaka e Prague), i cui opcode `MCOPY`, `TSTORE` e `TLOAD` non esistono su ETC ([documentazione di Solidity](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [documentazione di Foundry](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth con una genesi ETC

[[core-geth]] è il client che segue esattamente le regole di ETC, quindi una catena privata con Core-Geth è la devnet più fedele. Le sue due modalità di sviluppo integrate non corrispondono alla mainnet. Nella v1.12.23, `geth --dev` avvia una catena Proof of Authority con le regole Shanghai di Ethereum successive al Merge, base fee compresa, e `geth --dev.pow` avvia una catena Proof of Work con regole in stile ETC che si fermano a Istanbul, quindi rifiuta `PUSH0`. Nessuna delle due ha una modalità mainnet di ETC. Una catena creata dal tuo file di genesi sì.

Salva questo come `etc-dev.json`. Attiva al blocco 0 tutti gli aggiornamenti di ETC fino a Spiral, paga la ricompensa per blocco di ETC e accredita 1,000 ETC di test a un account. L'indirizzo è il primo account di test predefinito di Foundry e Hardhat, quindi i loro strumenti ne possiedono già la chiave.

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

Le impostazioni dei fork sono quelle che `geth dumpgenesis --mordor` stampa per Mordor, con ogni blocco impostato a 0. Lascia il network ID fuori dal file e passalo dalla riga di comando. Con un network ID dentro il blocco config, la v1.12.23 scriveva la genesi e poi andava in crash all'avvio ogni volta che ci abbiamo provato.

Scrivi la genesi, poi avvia il nodo con il mining attivo e senza peer.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` fa sì che il nodo non controlli la Proof of Work, il che rende poco costosa la produzione dei blocchi. Il miner costruisce comunque un dataset Ethash di circa 1 GB prima del primo blocco, e sulla nostra macchina il blocco 1 è arrivato dopo circa un minuto e mezzo. In seguito il nodo ha minato un blocco ogni pochi secondi e ha pagato 5 ETC all'etherbase, la ricompensa della prima era di ETC. Punta un wallet o uno strumento di pubblicazione a `http://127.0.0.1:8545` con chain ID 1337.

Abbiamo eseguito questi comandi con Core-Geth v1.12.23 su Linux e controllato le regole provando gli opcode. `PUSH0` funzionava, mentre `BASEFEE`, `TLOAD`, `MCOPY` e `BLOBHASH` erano rifiutati, come sulla mainnet. La [guida alle reti private](https://etclabscore.github.io/core-geth/tutorials/private-network/) di Core-Geth tratta le configurazioni con più nodi e usa impostazioni dei fork in stile Ethereum.

## Anvil e Hardhat

I simulatori locali si avviano in un secondo e si azzerano tra un test e l'altro, il che li rende adatti agli unit test. Nessuno dei due ha una modalità ETC, quindi imposta l'hard fork su Shanghai e il chain ID su 61.

```bash
anvil --hardfork shanghai --chain-id 61
```

Lo abbiamo eseguito con Anvil 1.8.6. Riportava il chain ID 61 e rifiutava gli opcode di Cancun. Senza `--hardfork`, Anvil applica le regole Ethereum più recenti, con cui `TLOAD` e `MCOPY` funzionano ([riferimento di Anvil](https://getfoundry.sh/anvil/reference/)). Il chain ID cambia solo ciò che il nodo riporta e il modo in cui vengono firmate le transazioni, non le regole.

Hardhat accetta le stesse due impostazioni nella sua configurazione di rete. Il suo hard fork predefinito è Osaka in Hardhat 3 e Prague in Hardhat 2 ([configurazione di Hardhat](https://hardhat.org/docs/reference/configuration)). Lo abbiamo ricavato dalla documentazione e non l'abbiamo eseguito.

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

Entrambi i simulatori mantengono EIP-1559 con Shanghai. I blocchi hanno una base fee, `BASEFEE` funziona e le transazioni di tipo 2 sono accettate, e nulla di questo vale su ETC. Un test che qui passa e usa `block.basefee` o i campi di EIP-1559 fallisce sulla mainnet. Esegui gli stessi test sulla devnet Core-Geth o su Mordor prima di pubblicare.

## Hyperledger Besu

Besu ha eseguito ETC per anni, ma nessuna versione attuale lo fa. Besu 26.2.0 ha rimosso ETC e Mordor, insieme a tutti gli hard fork di ETC ([note di rilascio](https://github.com/besu-eth/besu/releases/tag/26.2.0)), e la 26.8.1 ha eliminato la sua rete `dev` ([note di rilascio](https://github.com/besu-eth/besu/releases/tag/26.8.1)). Il [[besu-etc-plugin|Besu ETC Plugin]] riporta in Besu la mainnet di ETC e Mordor ([README](https://github.com/besu-etc/besu-etc-plugin)) e non descrive una rete di sviluppo. Per una devnet ETC, usa Core-Geth.
