---
title: Kensington Testnet
summary: testnet แบบ Proof of Work ด้วย Ethash ที่มีอายุสั้นตั้งแต่เดือนมิถุนายน 2019 ตั้งขึ้นเพื่อลองการอัปเกรด Atlantis ข้ามหลายไคลเอนต์ และถูกแทนที่ด้วย Mordor ในเดือนตุลาคมปีเดียวกัน
translation: machine
---

Kensington เป็น testnet ชั่วคราวแบบ Proof of Work สำหรับลอง [[atlantis]] ก่อนขึ้น mainnet ไฟล์การตั้งค่าถูก push ไปยังรีโพซิทอรี [eth-classic/kensington](https://github.com/eth-classic/kensington) เมื่อ 2019-06-04 โดยกำหนด Atlantis ไว้ที่บล็อก 100 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054))

[โพสต์เปิดตัว Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) ระบุข้อมูลของมันไว้ดังนี้

> 2019 Genesis, Proof-of-Work แบบ Ethash, Görli Testnet Initiative และ ChainSafe, ทดสอบ `Atlantis` แบบเฉพาะกิจ, Morden - Starting Nonce = Kensington, รองรับทุกไคลเอนต์

ไฟล์ genesis ให้ chain ID 1337 และ network ID 88 ([genesis สำหรับ Multi-Geth](https://github.com/eth-classic/kensington/blob/master/mgeth.json)) chain ID 1337 ยังเป็นค่าเริ่มต้นของเชนพัฒนาบนเครื่องหลายตัวด้วย กระเป๋าเงินที่ยังบันทึก Kensington ไว้จึงจะสับสนระหว่างสองเชน ไคลเอนต์ที่เข้าร่วมได้คือ Parity Ethereum 2.4.7, Geth Classic 6.0.6 และ Multi-Geth 1.9.1 ขึ้นไป

ในเดือนตุลาคม 2019 รีโพซิทอรีถูกอัปเดตเพื่อแจ้งว่า [[mordor]] ได้เข้ามาแทนที่แล้ว
