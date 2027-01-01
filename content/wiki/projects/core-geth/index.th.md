---
summary: ไคลเอนต์ภาษา Go สำหรับ Ethereum Classic และ testnet Mordor เป็น downstream ของ go-ethereum ที่ผสานรุ่นจากต้นทางเข้ามา ดูแลโดย Diego LL
translation: machine
---

Core-Geth เป็น downstream ของ [go-ethereum](https://github.com/ethereum/go-ethereum) ที่คง RPC, CLI และโครงสร้างการจัดเก็บข้อมูลของต้นทางไว้ พร้อมเพิ่มการตั้งค่าสำหรับ Ethereum Classic, testnet Mordor และเชน proof-of-work อื่นๆ Ethereum Classic Core ประกาศเปิดตัวเมื่อ 2020-03-05 ในฐานะ distribution ของ go-ethereum เมื่อ 2020-05-21 ETC Labs Core ได้เผยแพร่คู่มือสำหรับผู้ดูแลโหนดที่ย้ายจาก Parity มาใช้ Core-Geth

[[etc-cooperative]] ประกาศเมื่อ 2021-12-22 ว่าจะให้ทุนสนับสนุนการพัฒนา Core-Geth ปัจจุบัน [[diego-ll]] เป็นผู้ดูแลไคลเอนต์นี้ รุ่นต่างๆ เผยแพร่จาก repository `etclabscore/core-geth` ภายใต้สัญญาอนุญาต LGPL-3.0 พร้อม build สำหรับ Linux, macOS, Windows และ ARM หลายแบบ รุ่นล่าสุด ณ เวลาที่เขียนคือ v1.12.23 ซึ่งเผยแพร่เมื่อ 2026-08-14 โดย backport การถอดรหัสข้อความ p2p แบบหน่วงเวลาของ go-ethereum มาด้วย

ไคลเอนต์นี้ซิงก์ได้ในโหมด snap หรือ full และเก็บประวัติทั้งหมดได้ด้วย `--gcmode archive` เอกสาร [[ecip-1100]] ใช้ `etclabscore/core-geth` เป็น reference implementation ของ MESS

งานเกี่ยวกับ Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) อยู่ใน branch `forks/wasp` และยังไม่อยู่ในรีลีสใด ณ วันที่ 2026-12-28 โหนดส่วนใหญ่บนเครือข่ายรัน Core-Geth และ[หน้า PQAI](/pqai/)มีคำสั่งสำหรับอีกสี่ตัวที่เหลือ
