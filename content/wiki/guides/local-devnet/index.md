---
title: Running a Local Devnet
summary: How to run a private Ethereum Classic chain on your own machine during development, with Core-Geth and an ETC genesis or with Anvil and Hardhat set to the Shanghai rules that match mainnet's Spiral upgrade.
keywords: [private network, devnet]
status: draft
difficulty: intermediate
platforms: [linux, macos, windows]
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1109, title: "ECIP-1109: Spiral EVM and Protocol Upgrades"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1104, title: "ECIP-1104: Mystique EVM and Protocol Upgrades"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1066, title: "ECIP-1066: Ethereum Classic Network Upgrades"}
  - {url: https://github.com/etclabscore/core-geth/releases/tag/v1.12.23, title: Core-Geth v1.12.23, date: 2026-08-14}
  - {url: https://etclabscore.github.io/core-geth/tutorials/private-network/, title: Core-Geth private network tutorial}
  - {url: https://github.com/besu-eth/besu/releases/tag/26.2.0, title: Besu 26.2.0, date: 2026-03-05}
  - {url: https://github.com/besu-eth/besu/releases/tag/26.8.1, title: Besu 26.8.1, date: 2026-09-01}
  - {url: https://github.com/besu-etc/besu-etc-plugin, title: Besu ETC Plugin}
  - {url: https://getfoundry.sh/anvil/reference/, title: Anvil reference}
  - {url: https://getfoundry.sh/config/reference/solidity-compiler, title: Foundry compiler configuration}
  - {url: https://hardhat.org/docs/reference/configuration, title: Hardhat configuration reference}
  - {url: https://docs.soliditylang.org/en/latest/using-the-compiler.html, title: Using the Solidity compiler}
seeAlso: [networks, mordor, spiral, core-geth]
relations:
  partOf: [development-guides]
---

A devnet is a chain that runs only on your machine. Blocks come as fast as you want, accounts start with as much test ETC as you give them, and you can delete the whole chain and begin again. Use one while writing and testing contracts, then move to the public [[mordor|Mordor]] testnet before a mainnet release.

The one thing to get right is the rule set. A devnet that runs newer Ethereum rules than ETC will accept code that mainnet rejects. We checked the setups below on 2026-11-23.

## Which Rules Mainnet Runs

ETC mainnet is on [[spiral]], [[ecip-1109]], activated at block 19,250,000 on 2024-02-05. Spiral brought in the execution changes of Ethereum's Shanghai upgrade, among them the `PUSH0` opcode, and left out `PREVRANDAO` (EIP-4399) and withdrawals (EIP-4895) ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). The newest upgrade in the network upgrade list is Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). [[olympia]] is still a draft with no activation block.

ETC never took the EIP-1559 fee market. [[mystique]] left out EIP-1559 and the `BASEFEE` opcode (EIP-3198) because they conflict with ETC's monetary policy ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). A contract that reads `block.basefee` fails on ETC.

So the closest Ethereum setting is Shanghai, minus the base fee. Compile with the Shanghai EVM target. The Solidity compiler and Foundry default to newer targets (Osaka and Prague today), whose `MCOPY`, `TSTORE` and `TLOAD` opcodes do not exist on ETC ([Solidity docs](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [Foundry docs](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth with an ETC Genesis

[[core-geth]] is the client that follows ETC's rules exactly, so a private Core-Geth chain is the most faithful devnet. Its two built-in development modes do not match mainnet. In v1.12.23, `geth --dev` starts a proof-of-authority chain on Ethereum's post-merge Shanghai rules, base fee included, and `geth --dev.pow` starts a proof-of-work chain on ETC-style rules that stop at Istanbul, so it rejects `PUSH0`. Neither has an ETC mainnet mode. A chain from your own genesis file does.

Save this as `etc-dev.json`. It turns on every ETC upgrade through Spiral at block 0, pays the ETC block reward and funds one account with 1,000 test ETC. The address is the first default test account of Foundry and Hardhat, so their tools hold its key already.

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

The fork settings are the ones `geth dumpgenesis --mordor` prints for Mordor, with every block set to 0. Leave the network ID out of the file and pass it on the command line. With a network ID inside the config block, v1.12.23 wrote the genesis and then crashed on start every time we tried.

Write the genesis, then start the node with mining on and no peers.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` stops the node checking proof of work, which keeps blocks cheap. The miner still builds an Ethash dataset of about 1 GB before the first block, and on our machine block 1 came after about a minute and a half. After that the node mined a block every few seconds and paid 5 ETC to the etherbase, the reward of the first ETC era. Point a wallet or deployment tool at `http://127.0.0.1:8545` with chain ID 1337.

We ran these commands with Core-Geth v1.12.23 on Linux and checked the rules by probing opcodes. `PUSH0` worked, and `BASEFEE`, `TLOAD`, `MCOPY` and `BLOBHASH` were rejected, as on mainnet. Core-Geth's own [private network tutorial](https://etclabscore.github.io/core-geth/tutorials/private-network/) covers multi-node setups and uses Ethereum-style fork settings.

## Anvil and Hardhat

Local simulators start in a second and reset between test runs, which suits unit tests. Neither has an ETC mode, so set the hardfork to Shanghai and the chain ID to 61.

```bash
anvil --hardfork shanghai --chain-id 61
```

We ran this with Anvil 1.8.6. It reported chain ID 61 and rejected the Cancun opcodes. Without `--hardfork` Anvil runs the latest Ethereum rules, where `TLOAD` and `MCOPY` work ([Anvil reference](https://getfoundry.sh/anvil/reference/)). The chain ID only changes what the node reports and how transactions are signed, not the rules.

Hardhat takes the same two settings in its network configuration. Its default hardfork is Osaka in Hardhat 3 and Prague in Hardhat 2 ([Hardhat configuration](https://hardhat.org/docs/reference/configuration)). We took this from the documentation and did not run it.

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

Both simulators keep EIP-1559 under Shanghai. Blocks carry a base fee, `BASEFEE` works and type 2 transactions are accepted, none of which holds on ETC. A test that passes here and touches `block.basefee` or EIP-1559 fields fails on mainnet. Run the same tests against the Core-Geth devnet or Mordor before you deploy.

## Hyperledger Besu

Besu ran ETC for years, but no current release does. Besu 26.2.0 removed ETC and Mordor, along with every ETC hard fork ([release notes](https://github.com/besu-eth/besu/releases/tag/26.2.0)), and 26.8.1 dropped its `dev` network ([release notes](https://github.com/besu-eth/besu/releases/tag/26.8.1)). The [[besu-etc-plugin|Besu ETC Plugin]] adds ETC mainnet and Mordor back to Besu ([README](https://github.com/besu-etc/besu-etc-plugin)) and does not describe a development network. For an ETC devnet, use Core-Geth.
