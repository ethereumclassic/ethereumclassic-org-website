---
title: 运行本地开发网
summary: 开发期间如何在自己的机器上运行一条私有 Ethereum Classic 链，可以用 Core-Geth 加 ETC 创世文件，也可以用设置为与主网 Spiral 升级一致的 Shanghai 规则的 Anvil 和 Hardhat。
translation: machine
---

开发网是只在你自己机器上运行的链。出块想多快就多快，账户起始时有多少测试 ETC 由你决定，整条链可以删掉重来。编写和测试合约时用它，主网发布之前再转到公共的 [[mordor|Mordor]] 测试网。

唯一必须做对的是规则集。如果开发网运行的 Ethereum 规则比 ETC 新，它会接受主网拒绝的代码。我们于 2026-11-23 检查了下面的配置。

## 主网运行哪些规则

ETC 主网目前处于 [[spiral]]，即 [[ecip-1109]]，于 2024-02-05 在区块 19,250,000 启用。Spiral 引入了 Ethereum 的 Shanghai 升级中的执行层变更，其中包括 `PUSH0` 操作码，未纳入 `PREVRANDAO`（EIP-4399）和提款（EIP-4895）（[ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)）。网络升级列表中最新的升级是 Spiral（[ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)）。[[olympia]] 仍是没有启用区块的草案。

ETC 从未采用 EIP-1559 费用市场。[[mystique]] 未纳入 EIP-1559 和 `BASEFEE` 操作码（EIP-3198），因为它们与 ETC 的货币政策冲突（[ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)）。读取 `block.basefee` 的合约在 ETC 上会失败。

因此最接近的 Ethereum 设置是去掉基础费用的 Shanghai。编译时使用 Shanghai EVM 目标。Solidity 编译器和 Foundry 默认使用更新的目标（目前为 Osaka 和 Prague），其中的 `MCOPY`、`TSTORE` 和 `TLOAD` 操作码在 ETC 上不存在（[Solidity 文档](https://docs.soliditylang.org/en/latest/using-the-compiler.html)、[Foundry 文档](https://getfoundry.sh/config/reference/solidity-compiler)）。

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## 使用 ETC 创世文件的 Core-Geth

[[core-geth]] 是严格遵循 ETC 规则的客户端，因此私有的 Core-Geth 链是最忠实的开发网。它内置的两种开发模式与主网并不一致。在 v1.12.23 中，`geth --dev` 启动一条采用 Ethereum 合并后 Shanghai 规则（包括基础费用）的权威证明链，`geth --dev.pow` 启动一条采用 ETC 式规则但止于 Istanbul 的工作量证明链，因此它拒绝 `PUSH0`。两者都没有 ETC 主网模式。用你自己的创世文件建立的链则有。

将下面的内容保存为 `etc-dev.json`。它在区块 0 启用直到 Spiral 的全部 ETC 升级，支付 ETC 区块奖励，并向一个账户预置 1,000 测试 ETC。该地址是 Foundry 和 Hardhat 的第一个默认测试账户，所以它们的工具已经持有它的密钥。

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

分叉设置就是 `geth dumpgenesis --mordor` 为 Mordor 打印出的设置，所有区块都设为 0。文件中不要写网络 ID，而是在命令行中传入。如果在 config 块中写入网络 ID，在我们的每一次尝试中，v1.12.23 都写入了创世区块，随后在启动时崩溃。

先写入创世区块，然后启动节点，开启挖矿且不连接任何对等节点。

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` 让节点不再检查工作量证明，使出块成本很低。矿工在第一个区块之前仍会构建约 1 GB 的 Ethash 数据集，在我们的机器上，区块 1 大约在一分半钟后出现。此后节点每隔几秒挖出一个区块，并向 etherbase 支付 5 ETC，即第一个 ETC 奖励周期的奖励。将钱包或部署工具指向 `http://127.0.0.1:8545`，链 ID 为 1337。

我们在 Linux 上用 Core-Geth v1.12.23 运行了这些命令，并通过探测操作码检查了规则。`PUSH0` 可用，`BASEFEE`、`TLOAD`、`MCOPY` 和 `BLOBHASH` 被拒绝，与主网一致。Core-Geth 自己的[私有网络教程](https://etclabscore.github.io/core-geth/tutorials/private-network/)介绍了多节点配置，使用的是 Ethereum 式的分叉设置。

## Anvil 和 Hardhat

本地模拟器一秒即可启动，每次测试运行之间会重置，适合单元测试。两者都没有 ETC 模式，因此将硬分叉设为 Shanghai，链 ID 设为 61。

```bash
anvil --hardfork shanghai --chain-id 61
```

我们用 Anvil 1.8.6 运行了它。它报告链 ID 61，并拒绝 Cancun 操作码。不加 `--hardfork` 时，Anvil 运行最新的 Ethereum 规则，其中 `TLOAD` 和 `MCOPY` 可用（[Anvil 参考文档](https://getfoundry.sh/anvil/reference/)）。链 ID 只改变节点报告的内容和交易签名方式，不改变规则。

Hardhat 在其网络配置中接受同样的两项设置。Hardhat 3 的默认硬分叉是 Osaka，Hardhat 2 是 Prague（[Hardhat 配置](https://hardhat.org/docs/reference/configuration)）。这一点取自文档，我们没有实际运行。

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

两种模拟器在 Shanghai 下都保留了 EIP-1559。区块带有基础费用，`BASEFEE` 可用，类型 2 交易会被接受，而这些在 ETC 上都不成立。一个在这里通过、又用到 `block.basefee` 或 EIP-1559 字段的测试，在主网上会失败。部署之前，请在 Core-Geth 开发网或 Mordor 上运行同样的测试。

## Hyperledger Besu

Besu 支持 ETC 多年，但目前的版本都不再支持。Besu 26.2.0 移除了 ETC 和 Mordor，以及所有 ETC 硬分叉（[版本说明](https://github.com/besu-eth/besu/releases/tag/26.2.0)），26.8.1 又去掉了它的 `dev` 网络（[版本说明](https://github.com/besu-eth/besu/releases/tag/26.8.1)）。[[besu-etc-plugin|Besu ETC Plugin]] 为 Besu 重新加入 ETC 主网和 Mordor（[README](https://github.com/besu-etc/besu-etc-plugin)），但没有介绍任何开发网络。如需 ETC 开发网，请使用 Core-Geth。
