---
summary: การอัปเกรด ETC เมื่อ 2020-01-12 ที่บล็อก 9,573,000 ซึ่งเพิ่ม opcode CREATE2, EXTCODEHASH และการเลื่อนบิตจาก Constantinople โดยไม่รวมการเปลี่ยนแปลง SSTORE ของ EIP-1283
caption: การเปลี่ยนแปลงของ Constantinople รวมถึง CREATE2
translation: machine
---

Agharta นำ opcode ของ EVM จากการอัปเกรด Constantinople ของ Ethereum มาสู่ Ethereum Classic โดยเปิดใช้งานที่บล็อก 9,573,000 เมื่อ 2020-01-12 ตามที่กำหนดไว้ใน [[ecip-1056]] โดย meowsbits และ Wei Tang

การอัปเกรดนี้เปิดใช้สาม EIP ได้แก่ EIP-145 ที่เพิ่มคำสั่งเลื่อนบิต, EIP-1014 ที่เพิ่ม opcode `CREATE2` และ EIP-1052 ที่เพิ่ม `EXTCODEHASH` นอกจากนี้ยังรวมการเปลี่ยนแปลง Petersburg ของ Ethereum ไว้ด้วย ซึ่งยกเลิกการคิด gas สุทธิของ `SSTORE` ตาม EIP-1283 หลังพบปัญหา reentrancy

บรรดา testnet เปลี่ยนไปก่อน โดย [[morden|Morden Classic]] เปลี่ยนที่บล็อก 5,000,381 เมื่อ 2019-11-13, Mordor ที่ 301,243 เมื่อ 2019-11-20 และ Kotti ที่ 1,705,549 เมื่อ 2019-12-11

ประกาศ: [การอัปเกรด Hard Fork Agharta](/blog/2020-01-11-agharta-hard-fork-upgrade/)
