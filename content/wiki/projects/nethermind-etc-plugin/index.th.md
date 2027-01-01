---
summary: ปลั๊กอินที่เพิ่มการรองรับ ETC mainnet (chain 61) และ Mordor ให้ไคลเอนต์ Nethermind รันด้วย --config classic
translation: machine
---

Netc คือ Nethermind ETC Plugin สอนให้ [Nethermind](https://github.com/NethermindEth/nethermind) ไคลเอนต์ Ethereum ที่เขียนด้วย C# รู้จักกฎของ Ethereum Classic และ Mordor แต่ละรีลีสมีทั้งแบบปลั๊กอินอย่างเดียวและแบบรวมกับ Nethermind สำหรับ Linux, macOS และ Windows

เวอร์ชัน v2.3.0.2 ออกเมื่อ 2026-12-09 สร้างบน Nethermind 2.3.0 แก้ข้อผิดพลาดด้านฉันทามติสองรายการบน ETC mainnet และบันทึกรีลีสแนะนำให้ทุกโหนด mainnet อัปเกรด ค่ากำหนด `classic` และ `mordor` ใช้ snap sync และให้บริการ JSON-RPC ที่ 127.0.0.1:8545

นักขุดเชื่อมต่อผ่าน `eth_getWork` และ `eth_submitWork` กฎสำหรับ Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) อยู่บน branch `forks/wasp` และยังไม่อยู่ในรีลีสใด [หน้า PQAI](/pqai/#nethermind-etc-plugin)มีคำสั่งต่าง ๆ
