---
summary: ไคลเอนต์ชั้น execution ที่เขียนด้วย Scala 3 จาก Chippr Robotics สืบต่อจาก Mantis ของ IOHK รัน Ethereum Classic และ Mordor ได้โดยตรงด้วย proof of work แบบ Etchash
translation: machine
---

Fukuii สืบต่อจาก Mantis ไคลเอนต์ Scala ที่ Input Output เขียนสำหรับ Ethereum Classic โดยมี [[chippr-robotics]] เป็นผู้ดูแล มีโค้ดเบสของตนเอง ไม่ได้สร้างบน go-ethereum, Reth, Nethermind หรือ Besu และรันบน Java 25 ขึ้นไป

เวอร์ชัน 1.0.0 ออกเมื่อ 2026-12-28 เก็บเชนด้วยโครงสร้างใหม่ โหนดที่เคยรันเวอร์ชันก่อนหน้าจึงต้องซิงก์ใหม่หนึ่งครั้ง SNAP sync เปิดเป็นค่าเริ่มต้นสำหรับ Ethereum Classic และ Mordor รีลีสนี้มีกฎ Wasp ของ [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) แต่ปิดไว้ โดยไม่มีบล็อกเปิดใช้สำหรับเครือข่ายใด โหนดต้องใช้รีลีสที่ออกภายหลังก่อน fork

JSON-RPC รับการเชื่อมต่อที่ 127.0.0.1:8546 ไม่ใช่ 8545 ที่ไคลเอนต์อื่นส่วนใหญ่ใช้ นักขุดเชื่อมต่อกับโหนดผ่าน Stratum ได้ ซึ่งปิดอยู่จนกว่าจะเปิดในค่ากำหนด โครงการเผยแพร่ tarball, zip, Java archive, แพ็กเกจ Ubuntu, ตัวติดตั้ง Windows และคอนเทนเนอร์อิมเมจที่ลงนามแล้ว [หน้า PQAI](/pqai/#fukuii)มีคำสั่งต่าง ๆ
