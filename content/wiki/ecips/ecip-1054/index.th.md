---
title: การอัปเกรด EVM และโปรโตคอล Atlantis
summary: Meta ECIP ของ Atlantis ซึ่งนำการเปลี่ยนแปลง EVM ของ Spurious Dragon และ Byzantium มาสู่ ETC ที่บล็อก 8,772,000 เมื่อ 2019-09-12
translation: machine
---

## สิ่งที่กำหนดไว้

ECIP-1054 เขียนโดย [[meowsbits]] และสร้างขึ้นเมื่อ 2019-02-11 เปิดใช้ข้อเสนอปรับปรุง Ethereum สิบรายการจากการอัปเกรด Spurious Dragon และ Byzantium ได้แก่ การล้าง state trie (EIP-161) ขีดจำกัดขนาดโค้ดของสัญญา (EIP-170) opcode `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` และ `STATICCALL` precompile ของ `alt_bn128` และการยกกำลังแบบมอดูลาร์ รหัสสถานะในใบเสร็จธุรกรรม (EIP-658) และการปรับความยากที่นับ uncle ด้วย (EIP-100)

ข้อกำหนดตั้งการเปิดใช้ไว้ที่บล็อก 100 บน [[kensington|Kensington]] บล็อก 716,617 บน [[kotti]] บล็อก 4,729,274 บน [[morden|Morden]] และบล็อก 8,772,000 บน mainnet ของ ETC ส่วน ECIP-1066 บันทึกการเปิดใช้บน mainnet เมื่อ 2019-09-12 ว่าเป็น hard fork [[atlantis]] ECIP นี้มีสถานะ Final
