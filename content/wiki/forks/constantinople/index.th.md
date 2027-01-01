---
summary: การอัปเกรดของ Ethereum ในปี 2019 ที่เพิ่ม CREATE2, EXTCODEHASH และการเลื่อนบิต ETC รับ opcode ทั้งสามนี้มาใน Agharta เมื่อ 2020-01-12
caption: CREATE2 และการเลื่อนบิตที่ถูกลง
translation: machine
---

Constantinople เปิดใช้งานบน Ethereum ที่บล็อก 7,280,000 เมื่อ 2019-02-28 พร้อมกับ Petersburg โดยเพิ่มคำสั่งเลื่อนบิต (EIP-145), `CREATE2` (EIP-1014) และ `EXTCODEHASH` (EIP-1052) ส่วน EIP-1234 เลื่อน difficulty bomb ออกไปและลดรางวัลบล็อกจาก 3 เหลือ 2 ETH Petersburg ได้ถอด EIP-1283 การคิด gas สุทธิของ `SSTORE` ซึ่งเดิมวางแผนไว้สำหรับ Constantinople ออก หลังพบปัญหา reentrancy ที่อาจเกิดขึ้น

Ethereum Classic รับ EIP-145, EIP-1014 และ EIP-1052 มาใน [[agharta]] ที่บล็อก 9,573,000 ([[ecip-1056]]) โดยรวมการถอดของ Petersburg ไว้ด้วย EIP-1234 ไม่ได้ถูกนำมาใช้
