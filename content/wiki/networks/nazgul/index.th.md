---
title: Nazgul Testnet
summary: testnet ชั่วคราวแบบ Proof of Work ด้วย Ethash ตั้งแต่เดือนสิงหาคม 2019 รันร่วมกับ Whiteblock เพื่อทดสอบภาระหนักของการอัปเกรด Atlantis และถูกแทนที่ด้วย Mordor ในเดือนตุลาคมปีเดียวกัน
translation: machine
---

Nazgul เป็น testnet แบบ Proof of Work อายุสั้น สร้างขึ้นเพื่อใส่ภาระให้ [[atlantis]] ก่อนขึ้น mainnet การตั้งค่าถูกนำขึ้นรีโพซิทอรี [eth-classic/nazgul](https://github.com/eth-classic/nazgul) เมื่อ 2019-08-20 โดย Atlantis เปิดใช้ตั้งแต่บล็อก 0 [โพสต์เปิดตัว Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) อธิบายไว้ดังนี้

> 2019 Genesis, Proof-of-Work แบบ Ethash, Görli Testnet Initiative และ Whiteblock, ทดสอบภาระหนักของ `Atlantis`, testnet ชั่วคราว

chain spec ให้ chain ID 1447 และ network ID 88 ([chain spec ของ Parity](https://github.com/eth-classic/nazgul/blob/master/parity.json)) การเข้าร่วมต้องใช้ Parity Ethereum 2.5.6, Geth Classic 6.0.8 หรือ Multi-Geth 1.9.2 มีรีโพซิทอรีแยกอีกแห่งเก็บ[สแนปช็อตสถานะเชน](https://github.com/eth-classic/fork.nazgul.etc)ของมันไว้

ในเดือนตุลาคม 2019 รีโพซิทอรีถูกอัปเดตเพื่อแจ้งว่า [[mordor]] ได้เข้ามาแทนที่แล้ว
