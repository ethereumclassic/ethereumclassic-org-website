---
summary: การอัปเกรด ETC ในปี 2024 ที่นำการเปลี่ยนแปลง EVM ของ Shanghai รวมถึง PUSH0 เข้ามาที่บล็อก 19,250,000 และ MESS ถูกปิดที่บล็อกเดียวกัน
caption: การเปลี่ยนแปลงของ Shanghai และ MESS ถูกปิด
translation: machine
---

Spiral นำคุณสมบัติของการอัปเกรด Shanghai ของ Ethereum มาสู่ Ethereum Classic เพื่อรักษาความเข้ากันได้กับ Ethereum

ประกาศ: [Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/)

Spiral เปิดใช้งานที่บล็อก 19,250,000 ซึ่งขุดได้เมื่อ 2024-02-05 01:37 UTC หลังจากทดสอบบน Mordor ตั้งแต่บล็อก 9,957,000 [[ecip-1109]] รวม EIP-3651 (warm COINBASE), EIP-3855 (PUSH0), EIP-3860 (ขีดจำกัดและการคิดค่า initcode) และ EIP-6049 (ประกาศเลิกใช้ SELFDESTRUCT) แต่ไม่รวม EIP-4399 ดังนั้น opcode 0x44 บน ETC ยังคงคืนค่า difficulty ของบล็อก และไม่รวม EIP-4895 เนื่องจาก ETC ไม่มี validator [[ecip-1110]] กำหนดให้บล็อกเดียวกันนี้เป็นจุดปิด MESS ดูที่ [[mess-off]]
