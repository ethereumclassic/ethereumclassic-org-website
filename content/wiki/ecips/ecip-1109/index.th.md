---
title: การอัปเกรด EVM และโปรโตคอล Spiral
summary: Meta ECIP ของ hard fork Spiral ซึ่งนำการเปลี่ยนแปลง EVM ของ Shanghai เช่น PUSH0 มาสู่ ETC ที่บล็อก 19,250,000 เมื่อ 2024-02-05
translation: machine
---

Christos Ziogas, [[diego-ll]] และ [[meowsbits]] จาก [[etc-cooperative]] สร้าง ECIP-1109 เมื่อ 2023-05-10 รับ EIP สี่รายการจากการอัปเกรด [[shanghai]] ของ Ethereum ได้แก่ EIP-3651 (warm COINBASE) EIP-3855 (opcode PUSH0) EIP-3860 (การจำกัดขนาดและคิด gas ของ initcode) และ EIP-6049 (ประกาศเลิกใช้ SELFDESTRUCT)

ไม่รวม EIP-4399 (PREVRANDAO) และ EIP-4895 (การถอนจาก beacon chain) ซึ่งต้องอาศัย proof of stake บน ETC opcode 0x44 ยังคงคืนค่าความยากของบล็อก

Mordor เปิดใช้การเปลี่ยนแปลงที่บล็อก 9,957,000 ในเดือนพฤศจิกายน 2023 ตามด้วย mainnet ที่บล็อก 19,250,000 เมื่อ 2024-02-05 01:37 UTC โดย [[core-geth]] v1.12.17 เป็นรีลีสที่รองรับ MESS ถูกปิดที่บล็อกเดียวกันตาม [[ecip-1110]] ECIP นี้มีสถานะ Final
