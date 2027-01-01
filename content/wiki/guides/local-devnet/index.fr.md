---
title: Faire tourner un devnet local
summary: "Comment exécuter une chaîne Ethereum Classic privée sur votre propre machine pendant le développement, avec Core-Geth et un genesis ETC, ou avec Anvil et Hardhat réglés sur les règles Shanghai qui correspondent à la mise à niveau Spiral du mainnet."
translation: machine
---

Un devnet est une chaîne qui ne tourne que sur votre machine. Les blocs arrivent aussi vite que vous le voulez, les comptes démarrent avec autant d’ETC de test que vous leur en donnez, et vous pouvez supprimer toute la chaîne et recommencer. Utilisez-en un pour écrire et tester des contrats, puis passez au testnet public [[mordor|Mordor]] avant une mise en production sur le mainnet.

La seule chose à ne pas manquer est le jeu de règles. Un devnet qui applique des règles d’Ethereum plus récentes que celles d’ETC acceptera du code que le mainnet rejette. Nous avons vérifié les configurations ci-dessous le 2026-11-23.

## Les règles qu’applique le mainnet

Le mainnet d’ETC en est à [[spiral]], [[ecip-1109]], activée au bloc 19,250,000 le 2024-02-05. Spiral a apporté les changements d’exécution de la mise à niveau Shanghai d’Ethereum, dont l’opcode `PUSH0`, et a écarté `PREVRANDAO` (EIP-4399) et les retraits (EIP-4895) ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). La mise à niveau la plus récente de la liste des mises à niveau du réseau est Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). [[olympia]] est encore un projet, sans bloc d’activation.

ETC n’a jamais adopté le marché des frais de l’EIP-1559. [[mystique]] a écarté l’EIP-1559 et l’opcode `BASEFEE` (EIP-3198) parce qu’ils sont incompatibles avec la politique monétaire d’ETC ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). Un contrat qui lit `block.basefee` échoue sur ETC.

Le réglage Ethereum le plus proche est donc Shanghai, sans les frais de base. Compilez avec la cible EVM Shanghai. Le compilateur Solidity et Foundry visent par défaut des versions plus récentes (Osaka et Prague aujourd’hui), dont les opcodes `MCOPY`, `TSTORE` et `TLOAD` n’existent pas sur ETC ([documentation de Solidity](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [documentation de Foundry](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth avec un genesis ETC

[[core-geth]] est le client qui suit exactement les règles d’ETC, une chaîne Core-Geth privée est donc le devnet le plus fidèle. Ses deux modes de développement intégrés ne correspondent pas au mainnet. Dans la version 1.12.23, `geth --dev` démarre une chaîne en preuve d’autorité avec les règles Shanghai d’Ethereum d’après The Merge, frais de base compris, et `geth --dev.pow` démarre une chaîne en preuve de travail avec des règles de type ETC qui s’arrêtent à Istanbul, si bien qu’elle rejette `PUSH0`. Aucun des deux n’a de mode mainnet ETC. Une chaîne créée à partir de votre propre fichier genesis, si.

Enregistrez ceci sous le nom `etc-dev.json`. Ce fichier active toutes les mises à niveau d’ETC jusqu’à Spiral au bloc 0, verse la récompense de bloc d’ETC et crédite un compte de 1 000 ETC de test. L’adresse est celle du premier compte de test par défaut de Foundry et de Hardhat, leurs outils détiennent donc déjà sa clé.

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

Les réglages de fork sont ceux que `geth dumpgenesis --mordor` affiche pour Mordor, avec tous les blocs mis à 0. N’inscrivez pas le network ID dans le fichier, passez-le en ligne de commande. Avec un network ID dans le bloc config, la version 1.12.23 a écrit le genesis puis a planté au démarrage à chacun de nos essais.

Écrivez le genesis, puis démarrez le nœud avec le minage activé et sans pairs.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` empêche le nœud de vérifier la preuve de travail, ce qui rend les blocs peu coûteux. Le mineur construit tout de même un jeu de données Ethash d’environ 1 Go avant le premier bloc, et sur notre machine le bloc 1 est arrivé au bout d’environ une minute et demie. Ensuite, le nœud a miné un bloc toutes les quelques secondes et versé 5 ETC à l’etherbase, la récompense de la première ère d’ETC. Faites pointer un portefeuille ou un outil de déploiement vers `http://127.0.0.1:8545` avec le chain ID 1337.

Nous avons exécuté ces commandes avec Core-Geth v1.12.23 sous Linux et vérifié les règles en testant des opcodes. `PUSH0` a fonctionné, tandis que `BASEFEE`, `TLOAD`, `MCOPY` et `BLOBHASH` ont été rejetés, comme sur le mainnet. Le [tutoriel sur les réseaux privés](https://etclabscore.github.io/core-geth/tutorials/private-network/) de Core-Geth couvre les configurations à plusieurs nœuds et utilise des réglages de fork de type Ethereum.

## Anvil et Hardhat

Les simulateurs locaux démarrent en une seconde et se réinitialisent entre deux exécutions de tests, ce qui convient aux tests unitaires. Aucun n’a de mode ETC, réglez donc le hardfork sur Shanghai et le chain ID sur 61.

```bash
anvil --hardfork shanghai --chain-id 61
```

Nous avons exécuté cette commande avec Anvil 1.8.6. Il a annoncé le chain ID 61 et rejeté les opcodes de Cancun. Sans `--hardfork`, Anvil applique les règles d’Ethereum les plus récentes, avec lesquelles `TLOAD` et `MCOPY` fonctionnent ([référence d’Anvil](https://getfoundry.sh/anvil/reference/)). Le chain ID ne change que ce que le nœud annonce et la façon dont les transactions sont signées, pas les règles.

Hardhat prend les deux mêmes réglages dans sa configuration de réseau. Son hardfork par défaut est Osaka dans Hardhat 3 et Prague dans Hardhat 2 ([configuration de Hardhat](https://hardhat.org/docs/reference/configuration)). Nous avons repris cela de la documentation sans l’exécuter.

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

Les deux simulateurs conservent l’EIP-1559 sous Shanghai. Les blocs portent des frais de base, `BASEFEE` fonctionne et les transactions de type 2 sont acceptées, alors que rien de cela ne vaut sur ETC. Un test qui réussit ici et touche à `block.basefee` ou aux champs de l’EIP-1559 échoue sur le mainnet. Exécutez les mêmes tests sur le devnet Core-Geth ou sur Mordor avant de déployer.

## Hyperledger Besu

Besu a fait tourner ETC pendant des années, mais aucune version actuelle ne le fait. Besu 26.2.0 a retiré ETC et Mordor, ainsi que tous les hard forks d’ETC ([notes de version](https://github.com/besu-eth/besu/releases/tag/26.2.0)), et la version 26.8.1 a abandonné son réseau `dev` ([notes de version](https://github.com/besu-eth/besu/releases/tag/26.8.1)). Le [[besu-etc-plugin|plugin ETC pour Besu]] rajoute le mainnet d’ETC et Mordor à Besu ([README](https://github.com/besu-etc/besu-etc-plugin)) et ne décrit aucun réseau de développement. Pour un devnet ETC, utilisez Core-Geth.
