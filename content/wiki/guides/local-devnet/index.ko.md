---
title: 로컬 devnet 실행하기
summary: 개발 중에 자신의 컴퓨터에서 프라이빗 Ethereum Classic 체인을 실행하는 방법입니다. Core-Geth와 ETC 제네시스를 사용하거나, Anvil과 Hardhat을 메인넷의 Spiral 업그레이드에 해당하는 Shanghai 규칙으로 설정합니다.
translation: machine
---

devnet은 여러분의 컴퓨터에서만 실행되는 체인입니다. 블록은 원하는 만큼 빠르게 생성되고, 계정은 원하는 만큼의 테스트 ETC를 가지고 시작하며, 체인 전체를 삭제하고 처음부터 다시 시작할 수 있습니다. 컨트랙트를 작성하고 시험할 때 사용한 뒤, 메인넷 출시 전에 공개 [[mordor|Mordor]] 테스트넷으로 옮기세요.

반드시 제대로 맞춰야 할 것은 규칙 집합입니다. ETC보다 새로운 Ethereum 규칙을 실행하는 devnet은 메인넷이 거부하는 코드를 받아들입니다. 아래 설정은 2026-11-23에 확인했습니다.

## 메인넷이 실행하는 규칙

ETC 메인넷은 2024-02-05 블록 19,250,000에서 활성화된 [[spiral]], 즉 [[ecip-1109]] 상태입니다. Spiral은 `PUSH0` 옵코드를 비롯한 Ethereum Shanghai 업그레이드의 실행 변경 사항을 도입했고, `PREVRANDAO`(EIP-4399)와 출금(EIP-4895)은 제외했습니다([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). 네트워크 업그레이드 목록에서 가장 최신 업그레이드는 Spiral입니다([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). [[olympia]]는 아직 활성화 블록이 없는 초안입니다.

ETC는 EIP-1559 수수료 시장을 도입한 적이 없습니다. [[mystique]]는 ETC의 통화 정책과 충돌한다는 이유로 EIP-1559와 `BASEFEE` 옵코드(EIP-3198)를 제외했습니다([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). `block.basefee`를 읽는 컨트랙트는 ETC에서 실패합니다.

따라서 가장 가까운 Ethereum 설정은 기본 수수료를 뺀 Shanghai입니다. EVM 타깃을 Shanghai로 지정해 컴파일하세요. Solidity 컴파일러와 Foundry의 기본 타깃은 더 새로운 버전(현재 각각 Osaka와 Prague)이며, 이들의 `MCOPY`, `TSTORE`, `TLOAD` 옵코드는 ETC에 없습니다([Solidity 문서](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [Foundry 문서](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## ETC 제네시스를 사용하는 Core-Geth

[[core-geth]]는 ETC의 규칙을 정확히 따르는 클라이언트이므로, 프라이빗 Core-Geth 체인이 가장 충실한 devnet입니다. 내장된 두 가지 개발 모드는 메인넷과 일치하지 않습니다. v1.12.23에서 `geth --dev`는 기본 수수료를 포함한 Ethereum의 머지 이후 Shanghai 규칙으로 권위 증명(PoA) 체인을 시작하고, `geth --dev.pow`는 Istanbul에서 멈추는 ETC 방식 규칙으로 작업 증명 체인을 시작하므로 `PUSH0`를 거부합니다. 어느 쪽에도 ETC 메인넷 모드는 없습니다. 직접 만든 제네시스 파일로 구성한 체인이라면 메인넷 규칙을 따를 수 있습니다.

다음 내용을 `etc-dev.json`으로 저장하세요. 블록 0에서 Spiral까지의 모든 ETC 업그레이드를 켜고, ETC 블록 보상을 지급하며, 계정 하나에 테스트 ETC 1,000개를 넣어 둡니다. 이 주소는 Foundry와 Hardhat의 첫 번째 기본 테스트 계정이므로 두 도구가 이미 키를 가지고 있습니다.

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

포크 설정은 `geth dumpgenesis --mordor`가 Mordor용으로 출력하는 것과 같되, 모든 블록을 0으로 맞춘 것입니다. 네트워크 ID는 파일에 넣지 말고 명령줄에서 전달하세요. config 블록 안에 네트워크 ID를 넣었더니, v1.12.23은 시도할 때마다 제네시스를 기록한 뒤 시작 시 비정상 종료했습니다.

제네시스를 기록한 다음, 채굴을 켜고 피어 없이 노드를 시작하세요.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow`는 노드가 작업 증명을 검증하지 않게 해 블록 생성 비용을 낮춥니다. 그래도 채굴기는 첫 블록 전에 약 1 GB의 Ethash 데이터셋을 만들며, 저희 컴퓨터에서는 블록 1이 약 1분 30초 뒤에 나왔습니다. 그 후 노드는 몇 초마다 블록을 채굴해 etherbase에 ETC 첫 에라의 보상인 5 ETC를 지급했습니다. 지갑이나 배포 도구는 체인 ID 1337로 `http://127.0.0.1:8545`에 연결하세요.

이 명령은 Linux에서 Core-Geth v1.12.23으로 실행했고, 옵코드를 시험 호출해 규칙을 확인했습니다. 메인넷과 마찬가지로 `PUSH0`는 작동했고 `BASEFEE`, `TLOAD`, `MCOPY`, `BLOBHASH`는 거부되었습니다. Core-Geth의 [프라이빗 네트워크 튜토리얼](https://etclabscore.github.io/core-geth/tutorials/private-network/)은 다중 노드 구성을 다루며 Ethereum 방식의 포크 설정을 사용합니다.

## Anvil과 Hardhat

로컬 시뮬레이터는 1초 만에 시작하고 테스트 실행 사이에 초기화되므로 단위 테스트에 적합합니다. 둘 다 ETC 모드가 없으므로 하드 포크를 Shanghai로, 체인 ID를 61로 설정하세요.

```bash
anvil --hardfork shanghai --chain-id 61
```

Anvil 1.8.6으로 실행해 보았습니다. 체인 ID 61을 보고했고 Cancun 옵코드를 거부했습니다. `--hardfork`가 없으면 Anvil은 최신 Ethereum 규칙을 실행하며, 여기서는 `TLOAD`와 `MCOPY`가 작동합니다([Anvil 레퍼런스](https://getfoundry.sh/anvil/reference/)). 체인 ID는 노드가 보고하는 값과 트랜잭션 서명 방식만 바꿀 뿐, 규칙은 바꾸지 않습니다.

Hardhat도 네트워크 구성에서 같은 두 가지 설정을 받습니다. 기본 하드 포크는 Hardhat 3에서는 Osaka, Hardhat 2에서는 Prague입니다([Hardhat 구성](https://hardhat.org/docs/reference/configuration)). 이 내용은 문서에서 가져왔으며 직접 실행해 보지는 않았습니다.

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

두 시뮬레이터 모두 Shanghai에서도 EIP-1559를 유지합니다. 블록에 기본 수수료가 있고, `BASEFEE`가 작동하며, 타입 2 트랜잭션이 수락되는데, ETC에서는 어느 것도 해당하지 않습니다. 여기서 통과하면서 `block.basefee`나 EIP-1559 필드를 사용하는 테스트는 메인넷에서 실패합니다. 배포하기 전에 같은 테스트를 Core-Geth devnet이나 Mordor에서 실행하세요.

## Hyperledger Besu

Besu는 수년간 ETC를 지원했지만, 현재 릴리스 중에는 지원하는 것이 없습니다. Besu 26.2.0은 모든 ETC 하드 포크와 함께 ETC와 Mordor를 제거했고([릴리스 노트](https://github.com/besu-eth/besu/releases/tag/26.2.0)), 26.8.1은 `dev` 네트워크를 없앴습니다([릴리스 노트](https://github.com/besu-eth/besu/releases/tag/26.8.1)). [[besu-etc-plugin|Besu ETC Plugin]]은 ETC 메인넷과 Mordor를 Besu에 다시 추가하며([README](https://github.com/besu-etc/besu-etc-plugin)), 개발 네트워크는 설명하지 않습니다. ETC devnet에는 Core-Geth를 사용하세요.
