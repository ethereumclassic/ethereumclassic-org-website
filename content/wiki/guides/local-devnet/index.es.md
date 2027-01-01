---
title: Ejecutar una devnet local
summary: Cómo ejecutar en tu propia máquina una cadena privada de Ethereum Classic durante el desarrollo, con Core-Geth y un génesis de ETC o con Anvil y Hardhat configurados con las reglas Shanghai que corresponden a la actualización Spiral de la mainnet.
translation: machine
---

Una devnet es una cadena que solo se ejecuta en tu máquina. Los bloques llegan tan rápido como quieras, las cuentas empiezan con todo el ETC de prueba que les des y puedes borrar la cadena entera y empezar de nuevo. Úsala mientras escribes y pruebas contratos, y después pasa a la testnet pública [[mordor|Mordor]] antes de publicar en la mainnet.

Lo único que hay que acertar es el conjunto de reglas. Una devnet que ejecute reglas de Ethereum más nuevas que las de ETC aceptará código que la mainnet rechaza. Comprobamos las configuraciones de abajo el 2026-11-23.

## Qué reglas ejecuta la mainnet

La mainnet de ETC está en [[spiral]], [[ecip-1109]], activada en el bloque 19,250,000 el 2024-02-05. Spiral incorporó los cambios de ejecución de la actualización Shanghai de Ethereum, entre ellos el opcode `PUSH0`, y dejó fuera `PREVRANDAO` (EIP-4399) y las retiradas (EIP-4895) ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). La actualización más reciente en la lista de actualizaciones de la red es Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). [[olympia]] sigue siendo un borrador sin bloque de activación.

ETC nunca adoptó el mercado de comisiones de EIP-1559. [[mystique]] dejó fuera EIP-1559 y el opcode `BASEFEE` (EIP-3198) porque entran en conflicto con la política monetaria de ETC ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). Un contrato que lea `block.basefee` falla en ETC.

Así que la configuración de Ethereum más parecida es Shanghai, sin la comisión base. Compila con la versión de la EVM de Shanghai como objetivo. El compilador de Solidity y Foundry apuntan por defecto a versiones más nuevas (hoy Osaka y Prague), cuyos opcodes `MCOPY`, `TSTORE` y `TLOAD` no existen en ETC ([documentación de Solidity](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [documentación de Foundry](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth con un génesis de ETC

[[core-geth]] es el cliente que sigue exactamente las reglas de ETC, así que una cadena privada de Core-Geth es la devnet más fiel. Sus dos modos de desarrollo integrados no coinciden con la mainnet. En la v1.12.23, `geth --dev` arranca una cadena de prueba de autoridad con las reglas Shanghai de Ethereum posteriores a The Merge, comisión base incluida, y `geth --dev.pow` arranca una cadena de prueba de trabajo con reglas al estilo de ETC que se quedan en Istanbul, por lo que rechaza `PUSH0`. Ninguno ofrece un modo equivalente a la mainnet de ETC. Una cadena creada a partir de tu propio archivo génesis sí lo ofrece.

Guarda esto como `etc-dev.json`. Activa en el bloque 0 todas las actualizaciones de ETC hasta Spiral, paga la recompensa por bloque de ETC y asigna 1,000 ETC de prueba a una cuenta. La dirección es la primera cuenta de prueba por defecto de Foundry y Hardhat, así que sus herramientas ya tienen su clave.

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

Los ajustes de los forks son los que `geth dumpgenesis --mordor` imprime para Mordor, con todos los bloques puestos a 0. No incluyas el ID de red en el archivo y pásalo en la línea de comandos. Con un ID de red dentro del bloque config, la v1.12.23 escribió el génesis y después se cerró con un error al arrancar en todos los intentos.

Escribe el génesis y luego arranca el nodo con la minería activada y sin pares.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` hace que el nodo deje de comprobar la prueba de trabajo, lo que mantiene baratos los bloques. Aun así, el minero construye un conjunto de datos de Ethash de cerca de 1 GB antes del primer bloque, y en nuestra máquina el bloque 1 llegó al cabo de alrededor de un minuto y medio. Después, el nodo minó un bloque cada pocos segundos y pagó 5 ETC al etherbase, la recompensa de la primera era de ETC. Apunta una billetera o una herramienta de despliegue a `http://127.0.0.1:8545` con el chain ID 1337.

Ejecutamos estos comandos con Core-Geth v1.12.23 en Linux y comprobamos las reglas probando opcodes. `PUSH0` funcionó, y `BASEFEE`, `TLOAD`, `MCOPY` y `BLOBHASH` fueron rechazados, como en la mainnet. El [tutorial de redes privadas](https://etclabscore.github.io/core-geth/tutorials/private-network/) del propio Core-Geth cubre las configuraciones con varios nodos y usa ajustes de fork al estilo de Ethereum.

## Anvil y Hardhat

Los simuladores locales arrancan en un segundo y se reinician entre ejecuciones de pruebas, lo que va bien para las pruebas unitarias. Ninguno tiene un modo ETC, así que fija el hardfork en Shanghai y el chain ID en 61.

```bash
anvil --hardfork shanghai --chain-id 61
```

Lo ejecutamos con Anvil 1.8.6. Devolvió el chain ID 61 y rechazó los opcodes de Cancun. Sin `--hardfork`, Anvil ejecuta las reglas más recientes de Ethereum, en las que `TLOAD` y `MCOPY` funcionan ([referencia de Anvil](https://getfoundry.sh/anvil/reference/)). El chain ID solo cambia lo que el nodo devuelve y cómo se firman las transacciones, no las reglas.

Hardhat admite los mismos dos ajustes en su configuración de red. Su hardfork por defecto es Osaka en Hardhat 3 y Prague en Hardhat 2 ([configuración de Hardhat](https://hardhat.org/docs/reference/configuration)). Lo tomamos de la documentación y no lo ejecutamos.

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

Ambos simuladores mantienen EIP-1559 con Shanghai. Los bloques llevan una comisión base, `BASEFEE` funciona y se aceptan las transacciones de tipo 2, y nada de esto ocurre en ETC. Una prueba que pase aquí y que toque `block.basefee` o campos de EIP-1559 falla en la mainnet. Ejecuta las mismas pruebas contra la devnet de Core-Geth o contra Mordor antes de desplegar.

## Hyperledger Besu

Besu ejecutó ETC durante años, pero ninguna versión actual lo hace. Besu 26.2.0 eliminó ETC y Mordor, junto con todos los hard forks de ETC ([notas de la versión](https://github.com/besu-eth/besu/releases/tag/26.2.0)), y la 26.8.1 quitó su red `dev` ([notas de la versión](https://github.com/besu-eth/besu/releases/tag/26.8.1)). El [[besu-etc-plugin|plugin de ETC para Besu]] devuelve a Besu la mainnet de ETC y Mordor ([README](https://github.com/besu-etc/besu-etc-plugin)) y no describe ninguna red de desarrollo. Para una devnet de ETC, usa Core-Geth.
