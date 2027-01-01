---
summary: ปลั๊กอินที่เพิ่มกฎโปรโตคอลของ Ethereum Classic ให้ Hyperledger Besu เพื่อให้ Besu ซิงก์และตรวจสอบ ETC ได้
translation: machine
---

Betc คือ Besu ETC Plugin เพิ่มกฎของ Ethereum Classic และ Mordor ให้ [Besu](https://github.com/hyperledger/besu) ไคลเอนต์ Ethereum ที่เขียนด้วย Java ปลั๊กอินต้องใช้จุดเชื่อมต่อส่วนขยายที่ Besu ต้นทางไม่มี ไฟล์แพ็กเกจจึงมาพร้อม Besu ที่ build จาก fork [besu-etc/besu](https://github.com/besu-etc/besu)

เวอร์ชัน 26.6.1-etc ออกเมื่อ 2026-07-03 และครอบคลุมกฎจนถึง Spiral สร้างบน Besu 26.6.1 ซึ่งเป็นสายสุดท้ายก่อนที่ Besu จะนำ Proof of Work ออก หน้าเดียวกันมีรุ่นก่อนเผยแพร่ของปลั๊กอินบน Besu ที่ใหม่กว่า พร้อมการตรวจสอบ Proof of Work ของตนเอง ทั้งสองยังไม่รองรับ Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132))
