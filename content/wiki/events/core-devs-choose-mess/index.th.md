---
title: Core Devs Call ครั้งที่ 14 ส่ง MESS เข้าสู่การทดสอบ
summary: เมื่อ 2020-09-25 Core Devs Call ครั้งที่ 14 เลื่อน ECBP-1100 (MESS) เป็นสถานะ active พร้อมบล็อกทดสอบบน Mordor ขณะที่ PirlGuard และ VeriBlock ถูกข้ามไป และมีการหารือเรื่อง merged mining กับ Bitcoin และ checkpointing
caption: MESS เข้าสู่ Mordor หลังคอลหารือป้องกันการโจมตีหลายสัปดาห์
translation: machine
---

หลังการโจมตีในเดือนสิงหาคม 2020 (รวมถึง [[attack-2020-08-c]]) นักพัฒนาหลักจัดคอลต่อเนื่องหลายครั้ง คอลเรื่องคลังกลางเมื่อ 2020-08-13 มีข้อเสนอคลังกลางของ IOHK อยู่ในวาระ ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-08-13-core-devs-call-treasury-discussions-initial/)) คอลเมื่อ 2020-08-20 และ 2020-08-28 หยิบยกเรื่องการเปลี่ยนอัลกอริทึมการขุดและข้อเสนออื่น ๆ เกี่ยวกับการโจมตี 51% ในวันที่ 2020-08-28 RandomX ถูกปฏิเสธ ข้อเสนอ Keccak256 และ SHA3 ถูกเลื่อนเข้าสู่ last call และ checkpointing ([[ecip-1097]]) ถูกข้ามไปเพราะ IOHK ไม่ได้เข้าร่วม ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/333)) ส่วน [[etc-labs]] เสนอแผนของตนเอง ประกอบด้วยการขุดเชิงป้องกันและ "ระบบอนุญาโตตุลาการเพื่อยืนยันความเป็นที่สุด" ชื่อ Permapoint ([The Block](https://www.theblock.co/news/business/2020-08-20-etc-labs-strategy-51-pct-attacks-75437))

คอลครั้งที่ 14 ประชุมเมื่อ 16:00 UTC ของ 2020-09-25 โดย [[talha-cross]] เป็นผู้โพสต์บันทึก

> ECBP 1100 ได้สาธิตบน testnet ชื่อ "messnet" แล้ว เลื่อนเป็นสถานะ "active" พร้อมหมายเลขบล็อกบน mordor สำหรับการทดสอบ การตัดสินใจเรื่อง mainnet ขึ้นกับความคืบหน้าบน testnet ยังไม่มีหมายเลขบล็อกบน mainnet

PirlGuard ([[ecip-1092]]) "ถูกข้ามไป ไม่มีใครพูดสนับสนุน" VeriBlock ([[ecip-1094]]) ถูกข้ามไปจนกว่าจะมีการนำเสนอในสัปดาห์ถัดไป มีการหารือเรื่อง merged mining กับ Bitcoin ([[ecip-1096]]) ส่วน checkpointing "ต้องใช้ hardfork หรืออาจเป็น soft fork ก็ได้ เราจะต้องเลือกฝ่ายที่ไว้วางใจได้เป็นคณะกรรมการ" ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions/)) [[ecip-1099]] ยังคงอยู่ใน last call พร้อมหมายเลขบล็อกใหม่ ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/362)) MESS ขึ้นสู่ mainnet เมื่อ 2020-10-11 ([[mess-on]])
