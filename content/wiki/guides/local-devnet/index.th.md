---
title: การรัน Devnet บนเครื่องของคุณเอง
summary: วิธีรันเชน Ethereum Classic ส่วนตัวบนเครื่องของคุณเองระหว่างพัฒนา ด้วย Core-Geth และ genesis ของ ETC หรือด้วย Anvil และ Hardhat ที่ตั้งเป็นกฎ Shanghai ซึ่งตรงกับการอัปเกรด Spiral ของ mainnet
translation: machine
---

devnet คือเชนที่ทำงานบนเครื่องของคุณเท่านั้น บล็อกออกได้เร็วเท่าที่คุณต้องการ บัญชีเริ่มต้นด้วย ETC ทดสอบเท่าไรก็ได้ตามที่คุณกำหนด และคุณลบเชนทั้งหมดแล้วเริ่มใหม่ได้ ใช้มันขณะเขียนและทดสอบสัญญา จากนั้นย้ายไปที่ testnet สาธารณะ [[mordor|Mordor]] ก่อนปล่อยขึ้น mainnet

สิ่งสำคัญที่ต้องทำให้ถูกคือชุดกฎ devnet ที่ใช้กฎของ Ethereum ใหม่กว่า ETC จะยอมรับโค้ดที่ mainnet ปฏิเสธ เราตรวจสอบการตั้งค่าด้านล่างเมื่อ 2026-11-23

## mainnet ใช้กฎชุดใด

ETC mainnet ใช้ [[spiral]] หรือ [[ecip-1109]] ซึ่งเปิดใช้ที่บล็อก 19,250,000 เมื่อ 2024-02-05 Spiral นำการเปลี่ยนแปลงด้านการประมวลผลของการอัปเกรด Shanghai ของ Ethereum เข้ามา รวมถึง opcode `PUSH0` และเว้น `PREVRANDAO` (EIP-4399) กับการถอนเงิน (EIP-4895) ไว้ ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)) การอัปเกรดล่าสุดในรายการอัปเกรดเครือข่ายคือ Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)) ส่วน [[olympia]] ยังเป็นฉบับร่างและไม่มีบล็อกเปิดใช้

ETC ไม่เคยรับตลาดค่าธรรมเนียมแบบ EIP-1559 [[mystique]] เว้น EIP-1559 และ opcode `BASEFEE` (EIP-3198) ไว้เพราะขัดกับนโยบายการเงินของ ETC ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)) สัญญาที่อ่านค่า `block.basefee` จะทำงานล้มเหลวบน ETC

ดังนั้นการตั้งค่าฝั่ง Ethereum ที่ใกล้เคียงที่สุดคือ Shanghai โดยไม่มี base fee ให้คอมไพล์ด้วยเป้าหมาย EVM แบบ Shanghai คอมไพเลอร์ Solidity และ Foundry ใช้เป้าหมายที่ใหม่กว่าเป็นค่าเริ่มต้น (ปัจจุบันคือ Osaka และ Prague) ซึ่ง opcode `MCOPY`, `TSTORE` และ `TLOAD` ของเป้าหมายเหล่านั้นไม่มีอยู่บน ETC ([เอกสาร Solidity](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [เอกสาร Foundry](https://getfoundry.sh/config/reference/solidity-compiler))

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth กับ genesis ของ ETC

[[core-geth]] คือไคลเอนต์ที่ทำตามกฎของ ETC ตรงทุกประการ เชน Core-Geth ส่วนตัวจึงเป็น devnet ที่เหมือนจริงที่สุด โหมดพัฒนาในตัวสองโหมดของมันไม่ตรงกับ mainnet ใน v1.12.23 `geth --dev` จะเริ่มเชน Proof of Authority ที่ใช้กฎ Shanghai หลัง The Merge ของ Ethereum รวมถึง base fee ส่วน `geth --dev.pow` จะเริ่มเชน Proof of Work ที่ใช้กฎแบบ ETC ซึ่งหยุดอยู่ที่ Istanbul จึงปฏิเสธ `PUSH0` ไม่มีโหมดใดในสองโหมดนี้ที่ใช้กฎแบบ ETC mainnet แต่เชนที่สร้างจากไฟล์ genesis ของคุณเองใช้ได้

บันทึกไฟล์นี้เป็น `etc-dev.json` ไฟล์นี้เปิดการอัปเกรด ETC ทุกรายการจนถึง Spiral ที่บล็อก 0 จ่ายรางวัลบล็อกแบบ ETC และเติมเงินให้บัญชีหนึ่งด้วย ETC ทดสอบ 1,000 ที่อยู่นี้คือบัญชีทดสอบเริ่มต้นบัญชีแรกของ Foundry และ Hardhat เครื่องมือเหล่านั้นจึงมีกุญแจอยู่แล้ว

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

การตั้งค่า fork เป็นชุดเดียวกับที่ `geth dumpgenesis --mordor` พิมพ์ออกมาสำหรับ Mordor โดยตั้งทุกบล็อกเป็น 0 อย่าใส่ network ID ไว้ในไฟล์ แต่ให้ส่งผ่านบรรทัดคำสั่ง เมื่อใส่ network ID ไว้ในบล็อก config แล้ว v1.12.23 เขียน genesis ได้แต่ล่มตอนเริ่มทำงานทุกครั้งที่เราลอง

เขียน genesis แล้วเริ่มโหนดโดยเปิดการขุดและไม่มี peer

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` ทำให้โหนดไม่ตรวจสอบ Proof of Work บล็อกจึงออกได้โดยใช้ทรัพยากรน้อย นักขุดยังต้องสร้างชุดข้อมูล Ethash ขนาดราว 1 GB ก่อนบล็อกแรก บนเครื่องของเราบล็อก 1 ออกมาหลังราวหนึ่งนาทีครึ่ง จากนั้นโหนดขุดบล็อกได้ทุกไม่กี่วินาทีและจ่าย 5 ETC ให้ etherbase ซึ่งเป็นรางวัลของยุคแรกของ ETC ชี้กระเป๋าเงินหรือเครื่องมือ deploy ไปที่ `http://127.0.0.1:8545` ด้วย chain ID 1337

เรารันคำสั่งเหล่านี้ด้วย Core-Geth v1.12.23 บน Linux และตรวจสอบกฎโดยลองเรียก opcode `PUSH0` ใช้งานได้ ส่วน `BASEFEE`, `TLOAD`, `MCOPY` และ `BLOBHASH` ถูกปฏิเสธ เช่นเดียวกับบน mainnet [บทแนะนำเครือข่ายส่วนตัว](https://etclabscore.github.io/core-geth/tutorials/private-network/)ของ Core-Geth เองครอบคลุมการตั้งค่าหลายโหนด และใช้การตั้งค่า fork แบบ Ethereum

## Anvil และ Hardhat

ตัวจำลองบนเครื่องเริ่มทำงานในหนึ่งวินาทีและรีเซ็ตระหว่างการทดสอบแต่ละรอบ จึงเหมาะกับ unit test ทั้งสองไม่มีโหมด ETC ให้ตั้ง hardfork เป็น Shanghai และ chain ID เป็น 61

```bash
anvil --hardfork shanghai --chain-id 61
```

เรารันคำสั่งนี้ด้วย Anvil 1.8.6 มันรายงาน chain ID 61 และปฏิเสธ opcode ของ Cancun หากไม่ใส่ `--hardfork` Anvil จะใช้กฎ Ethereum ล่าสุด ซึ่ง `TLOAD` และ `MCOPY` ใช้งานได้ ([เอกสารอ้างอิง Anvil](https://getfoundry.sh/anvil/reference/)) chain ID เปลี่ยนเพียงค่าที่โหนดรายงานและวิธีลงนามธุรกรรม ไม่ได้เปลี่ยนกฎ

Hardhat รับการตั้งค่าสองอย่างเดียวกันนี้ในการตั้งค่าเครือข่าย hardfork เริ่มต้นคือ Osaka ใน Hardhat 3 และ Prague ใน Hardhat 2 ([การตั้งค่า Hardhat](https://hardhat.org/docs/reference/configuration)) ข้อมูลนี้เรานำมาจากเอกสารและไม่ได้ทดลองรัน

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

ตัวจำลองทั้งสองยังคง EIP-1559 ไว้ภายใต้ Shanghai บล็อกมี base fee, `BASEFEE` ใช้งานได้ และรับธุรกรรม type 2 ซึ่งทั้งหมดนี้ไม่เป็นจริงบน ETC การทดสอบที่ผ่านที่นี่และแตะ `block.basefee` หรือฟิลด์ของ EIP-1559 จะล้มเหลวบน mainnet จงรันการทดสอบชุดเดียวกันกับ devnet ของ Core-Geth หรือ Mordor ก่อน deploy

## Hyperledger Besu

Besu รัน ETC มาหลายปี แต่ไม่มีรีลีสปัจจุบันใดทำได้อีกแล้ว Besu 26.2.0 ถอด ETC และ Mordor ออก พร้อมกับ hard fork ของ ETC ทั้งหมด ([บันทึกรีลีส](https://github.com/besu-eth/besu/releases/tag/26.2.0)) และ 26.8.1 ตัดเครือข่าย `dev` ของตนออก ([บันทึกรีลีส](https://github.com/besu-eth/besu/releases/tag/26.8.1)) [[besu-etc-plugin|Besu ETC Plugin]] เพิ่ม ETC mainnet และ Mordor กลับเข้าไปใน Besu ([README](https://github.com/besu-etc/besu-etc-plugin)) และไม่ได้กล่าวถึงเครือข่ายสำหรับการพัฒนา สำหรับ devnet ของ ETC ให้ใช้ Core-Geth
