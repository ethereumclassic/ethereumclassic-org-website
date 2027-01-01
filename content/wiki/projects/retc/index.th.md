---
summary: ไคลเอนต์ภาษา Rust สำหรับ Ethereum Classic และ Mordor สร้างบน Reth ต้นทางที่ไม่ดัดแปลง พร้อมการซิงก์แบบ Proof of Work การขุด และกฎ ETC ของตนเอง
translation: machine
---

Retc รัน Ethereum Classic และ Mordor บน [Reth](https://github.com/paradigmxyz/reth) ไคลเอนต์ Ethereum ที่เขียนด้วย Rust Reth ไม่มี Proof of Work ดังนั้น Retc จึงนำการซิงก์ การตรวจสอบ Etchash และการขุดของตนเองมาด้วย โดยไม่ดัดแปลงโค้ดของ Reth เผยแพร่ภายใต้สัญญาอนุญาต Apache 2.0 และ MIT

โครงการระบุว่าเป็นโค้ดใหม่ที่ควรถือว่าอยู่ในขั้นทดลอง รีลีสแรก v0.1.0 ออกเมื่อ 2026-12-31 พร้อมไบนารีสำหรับ Linux และ Mac ที่ใช้ชิป Apple หากจะ build จากซอร์สต้องมี Rust 1.100 ขึ้นไป ไม่มี snap sync โหนดต้องประมวลผลเชนใหม่ตั้งแต่ genesis หรือเริ่มจาก snapshot ที่โครงการเผยแพร่ด้วย `retc download`

นักขุดเชื่อมต่อผ่าน `eth_getWork` และ `eth_submitWork` กฎสำหรับ Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) อยู่บน branch `forks/wasp` [หน้า PQAI](/pqai/#retc)มีคำสั่งต่าง ๆ
