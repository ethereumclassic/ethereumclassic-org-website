---
title: OpenEthereum และ Multi-Geth เลิกรองรับ ETC
summary: เมื่อ 2020-07-16 OpenEthereum merge pull request ที่ถอด Ethereum Classic ออก และ Multi-Geth ถอดออกเมื่อ 2020-07-31 เหลือ Core-Geth และ Besu เป็นไคลเอนต์ที่สามารถตามฟอร์กในอนาคตของ ETC ได้
caption: ไคลเอนต์สองตัวที่รันโหนด ETC ส่วนใหญ่ถอนตัวจากเชน
translation: machine
---

นักพัฒนา OpenEthereum ชื่อ vorot93 เปิด "Remove Ethereum Classic" เมื่อ 2020-07-15 โดยอ้าง "กระแสแง่ลบที่ต่อเนื่องจากผู้มีส่วนได้ส่วนเสียของ ETC" และลงท้ายว่า "บางทีอาจถึงเวลาหย่าร้างกันแล้ว" [[wei-tang]] อนุมัติในวันเดียวกัน พร้อมเสริมว่าการรองรับ ETC ใน Multi-Geth ก็ "อยู่ระหว่างการเลิกรองรับ" เช่นกัน Georgi87 อนุมัติเพื่อให้ Gnosis สามารถ "มุ่งการพัฒนาไปที่ mainnet ของ Ethereum" และถูก merge เมื่อเวลา 16:54 UTC วันที่ 2020-07-16 [[bob-summerwill]] ตอบว่าฐานโค้ดนี้ "ยังมีผู้ใช้ปลายทางบน ETC เกือบ 50% ใช้อยู่" และ Cooperative จะแนะนำ [[core-geth]] กับ Hyperledger Besu ([GitHub](https://github.com/openethereum/parity-ethereum/pull/11821)) OpenEthereum ประกาศเรื่องนี้บน X เมื่อ 2020-07-21 ([OpenEthereum](https://x.com/OpenEthereumOrg/status/1285555754775322626))

CoinDesk นับโหนด ETC ได้ 615 โหนด โดยใช้ OpenEthereum 294 โหนด และ Multi-Geth 131 โหนด ดังนั้นจะมี 425 โหนดที่ไม่ตามฟอร์กในอนาคต Besu มีสามโหนด และ Core-Geth 187 โหนด ([CoinDesk](https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project)) Multi-Geth v1.9.18 ถอด ETC ออกเมื่อ 2020-07-31 โดยระบุว่า Ethereum Classic "ละเมิดหลักการแกนกลาง" เรื่องความไม่เปลี่ยนแปลงใน Phoenix และชี้ถึง "ความเป็นพิษของชุมชนที่มากเกินไป" ([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.9.18)) [[attack-2020-08-a]] เริ่มในวันเดียวกัน OpenEthereum v3.1.0 ถอด Classic ออกจากโค้ดเมื่อ 2020-11-03 ([GitHub](https://github.com/openethereum/openethereum/releases/tag/v3.1.0))
