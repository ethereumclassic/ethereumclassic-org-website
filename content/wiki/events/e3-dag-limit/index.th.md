---
title: Antminer E3 หลุดจาก ETC เมื่อ DAG ใหญ่ขึ้น
summary: ตั้งแต่ 2020-02-21 เมื่อ ETC ถึง Ethash epoch 328 ซึ่งมี DAG ราว 3.56 GB แรงขุดของ Antminer E3 รุ่น 4 GB ของ Bitmain บน ETC ตกจากราว 180 MH/s เหลือ 30 MH/s จนกระทั่งมีเฟิร์มแวร์ใหม่เมื่อ 2020-03-17
caption: DAG ใหญ่เกินหน่วยความจำ 4 GB ของ Antminer E3
translation: machine
---

[[2miners]] เริ่มได้รับรายงานว่าเครื่องขุด [[antminer-e3|Antminer E3]] ทำงานช้าบนพูล ETC ของตนเมื่อวันศุกร์ที่ 2020-02-21 เครื่องเหล่านี้ระบุกำลังไว้ 180 MH/s แต่ผู้ใช้เห็นเพียง 30 MH/s และ "พูล Ethereum Classic (ETC) ทั้งหมดในโลกรายงานการลดลงของแฮชเรตแบบเดียวกัน" ขณะที่การขุด ETH ไม่ได้รับผลกระทบ ตอนนั้น ETC อยู่ที่ epoch 328 และ ETH อยู่ที่ 318 ฝ่ายสนับสนุนของ Bitmain ตอบว่า "เครื่องขุด E3 เป็นการ์ดจอ 4G" และ "ความจุ DDR ของมันถึงขีดจำกัดสูงสุดแล้ว" ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)) เนื่องจากหนึ่ง epoch มี 30,000 บล็อก epoch 328 จึงเริ่มที่บล็อก 9,840,000 ซึ่งขุดเมื่อ 2020-02-21 22:41 UTC ([Blockscout](https://etc.blockscout.com/block/9840000)) CoinGeek ประมาณว่า DAG ของ ETC อยู่ที่ 3.56 GB เทียบกับ 3.48 GB บน Ethereum ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/))

[[bitmain]] ออกเฟิร์มแวร์ใหม่เมื่อ 2020-03-17 และ 2Miners ทดสอบแล้วพบว่า E3 กลับมาขุด ETC ได้อีก ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)) Cointelegraph รายงานว่าบล็อกโพสต์ของ Bitmain เมื่อ 2020-03-30 ระบุว่าเฟิร์มแวร์ดังกล่าวขยายการใช้หน่วยความจำ DDR และทำให้ E3 มีความสูงบล็อกสุดท้ายโดยประมาณที่ 11,400,000 ซึ่งจะขุด Ether ต่อได้ถึงราวเดือนตุลาคม 2020 ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update))

ในเดือนกันยายน 2020 [[ecip-1099]] เสนอให้เพิ่มความยาว epoch เป็นสองเท่าจาก 30,000 เป็น 60,000 บล็อก เพราะ "GPU 4GB กำลังจะใช้การไม่ได้" โดยกำหนดการเปิดใช้บน mainnet ที่บล็อก 11,700,000 ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)) ซึ่งคือการอัปเกรด [[thanos]]
