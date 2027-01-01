---
title: ローカル devnet の実行
summary: 開発中に自分のマシンでプライベートな Ethereum Classic チェーンを動かす方法。Core-Geth と ETC のジェネシスを使うか、Anvil と Hardhat をメインネットの Spiral アップグレードに対応する Shanghai のルールに設定します。
translation: machine
---

devnet は自分のマシンだけで動くチェーンです。ブロックは望む速さで生成され、アカウントは与えただけのテスト用 ETC を持って始まり、チェーン全体を削除してやり直すこともできます。コントラクトを書いてテストする間はこれを使い、メインネットへのリリース前に公開テストネットの [[mordor|Mordor]] に移りましょう。

大事なのはルールセットを正しくすることです。ETC より新しい Ethereum のルールで動く devnet は、メインネットが拒否するコードを受け付けてしまいます。以下の構成は 2026-11-23 に確認しました。

## メインネットが使うルール {#which-rules-mainnet-runs}

ETC のメインネットは [[spiral]] ([[ecip-1109]]) の状態で、2024-02-05 にブロック 19,250,000 で有効化されました。Spiral は、`PUSH0` オペコードをはじめとする Ethereum の Shanghai アップグレードの実行面の変更を取り入れ、`PREVRANDAO` (EIP-4399) と引き出し (EIP-4895) を除外しました ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109))。ネットワークアップグレードの一覧で最も新しいのは Spiral です ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066))。[[olympia]] はまだ Draft で、有効化ブロックはありません。

ETC は EIP-1559 の手数料市場を採用していません。[[mystique]] は、ETC の金融政策と衝突するため、EIP-1559 と `BASEFEE` オペコード (EIP-3198) を除外しました ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104))。`block.basefee` を読み取るコントラクトは ETC では失敗します。

つまり、Ethereum の設定で最も近いのは、ベースフィーを除いた Shanghai です。EVM ターゲットを Shanghai にしてコンパイルしてください。Solidity コンパイラーと Foundry はより新しいターゲット (現在は Osaka と Prague) がデフォルトで、そこに含まれる `MCOPY`、`TSTORE`、`TLOAD` のオペコードは ETC に存在しません ([Solidity docs](https://docs.soliditylang.org/en/latest/using-the-compiler.html)、[Foundry docs](https://getfoundry.sh/config/reference/solidity-compiler))。

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## ETC のジェネシスを使う Core-Geth {#core-geth-with-an-etc-genesis}

[[core-geth]] は ETC のルールに正確に従うクライアントなので、プライベートな Core-Geth チェーンが最も忠実な devnet になります。2 つある組み込みの開発モードは、メインネットと一致しません。v1.12.23 では、`geth --dev` はベースフィーを含む The Merge 後の Ethereum の Shanghai ルールでプルーフ・オブ・オーソリティのチェーンを開始し、`geth --dev.pow` は Istanbul で止まる ETC 風のルールでプルーフ・オブ・ワークのチェーンを開始するため、`PUSH0` を拒否します。どちらにも ETC メインネットのモードはありません。独自のジェネシスファイルから作るチェーンならそれができます。

次の内容を `etc-dev.json` として保存します。これは Spiral までのすべての ETC アップグレードをブロック 0 で有効にし、ETC のブロック報酬を支払い、1 つのアカウントに 1,000 テスト ETC を入れます。アドレスは Foundry と Hardhat のデフォルトの最初のテストアカウントなので、これらのツールはすでにその鍵を持っています。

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

フォークの設定は、`geth dumpgenesis --mordor` が Mordor について出力するもので、すべてのブロックを 0 にしています。ネットワーク ID はファイルに書かず、コマンドラインで渡してください。config ブロック内にネットワーク ID があると、v1.12.23 はジェネシスを書き込んだ後、何度試しても起動時にクラッシュしました。

ジェネシスを書き込み、マイニングを有効にしてピアなしでノードを起動します。

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` はノードによるプルーフ・オブ・ワークの検証を止めるので、ブロックを低コストに保てます。それでもマイナーは最初のブロックの前に約 1 GB の Ethash データセットを構築し、私たちのマシンではブロック 1 が生成されるまで約 1 分半かかりました。その後、ノードは数秒ごとにブロックをマイニングし、最初の ETC エラの報酬である 5 ETC を etherbase に支払いました。ウォレットやデプロイツールはチェーン ID 1337 で `http://127.0.0.1:8545` に接続してください。

これらのコマンドは Linux 上の Core-Geth v1.12.23 で実行し、オペコードを調べてルールを確認しました。メインネットと同じく、`PUSH0` は動作し、`BASEFEE`、`TLOAD`、`MCOPY`、`BLOBHASH` は拒否されました。Core-Geth 公式の[プライベートネットワークのチュートリアル](https://etclabscore.github.io/core-geth/tutorials/private-network/)は複数ノードの構成を扱っており、Ethereum 風のフォーク設定を使っています。

## Anvil と Hardhat {#anvil-and-hardhat}

ローカルシミュレーターは 1 秒で起動し、テストの実行ごとにリセットされるので、ユニットテストに向いています。どちらにも ETC モードはないため、ハードフォークを Shanghai に、チェーン ID を 61 に設定してください。

```bash
anvil --hardfork shanghai --chain-id 61
```

これは Anvil 1.8.6 で実行しました。チェーン ID 61 を返し、Cancun のオペコードを拒否しました。`--hardfork` を指定しないと、Anvil は最新の Ethereum のルールで動き、`TLOAD` と `MCOPY` が使えてしまいます ([Anvil reference](https://getfoundry.sh/anvil/reference/))。チェーン ID が変えるのはノードが報告する値とトランザクションの署名方法だけで、ルールは変わりません。

Hardhat もネットワーク設定で同じ 2 つを指定します。デフォルトのハードフォークは、Hardhat 3 では Osaka、Hardhat 2 では Prague です ([Hardhat configuration](https://hardhat.org/docs/reference/configuration))。これはドキュメントから引いたもので、実行はしていません。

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

どちらのシミュレーターも、Shanghai でも EIP-1559 は残ります。ブロックにはベースフィーがあり、`BASEFEE` が動作し、タイプ 2 トランザクションが受け付けられますが、いずれも ETC には当てはまりません。ここで通っても、`block.basefee` や EIP-1559 のフィールドに触れるテストはメインネットで失敗します。デプロイする前に、同じテストを Core-Geth の devnet か Mordor に対して実行してください。

## Hyperledger Besu {#hyperledger-besu}

Besu は何年も ETC に対応していましたが、現行のリリースはどれも対応していません。Besu 26.2.0 は、すべての ETC ハードフォークとともに ETC と Mordor を削除し ([リリースノート](https://github.com/besu-eth/besu/releases/tag/26.2.0))、26.8.1 は `dev` ネットワークを廃止しました ([リリースノート](https://github.com/besu-eth/besu/releases/tag/26.8.1))。[[besu-etc-plugin|Besu ETC Plugin]] は ETC のメインネットと Mordor を Besu に戻しますが ([README](https://github.com/besu-etc/besu-etc-plugin))、開発用ネットワークについては説明していません。ETC の devnet には Core-Geth を使ってください。
