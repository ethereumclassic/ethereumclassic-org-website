---
title: การอัปเกรด EVM และโปรโตคอล Agharta
summary: Meta ECIP ของ Agharta ซึ่งนำ opcode ของ Constantinople และ Petersburg รวมถึง CREATE2 มาสู่ ETC ที่บล็อก 9,573,000 ในเดือนมกราคม 2020
translation: machine
---

## สิ่งที่กำหนดไว้

ECIP-1056 เขียนโดย [[meowsbits]] และ [[wei-tang]] และสร้างขึ้นเมื่อ 2019-03-25 เปิดใช้ข้อเสนอปรับปรุง Ethereum สามรายการ คือคำสั่งเลื่อนบิต (EIP-145) opcode `CREATE2` (EIP-1014) และ opcode `EXTCODEHASH` (EIP-1052) โดยทำตาม Petersburg จึงไม่รวมการเปลี่ยนแปลงการคิด gas สุทธิของ `SSTORE` ที่ Ethereum ยกเลิกไป

ข้อกำหนดตั้งการเปิดใช้ไว้ที่บล็อก 5,000,381 บน [[morden|Morden]] บล็อก 301,243 บน [[mordor]] บล็อก 1,705,549 บน [[kotti]] และบล็อก 9,573,000 บน mainnet ของ ETC บล็อกบน mainnet ถูกขุดเมื่อ 2020-01-12 ในฐานะ hard fork [[agharta]] ECIP นี้มีสถานะ Final
