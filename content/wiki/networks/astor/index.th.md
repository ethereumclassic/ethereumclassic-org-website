---
title: Astor Testnet
summary: testnet เชิงทดลองสำหรับ Proof of Work แบบ Keccak-256 ซึ่งเป็นการเปลี่ยนวิธีขุดที่เสนอใน ECIP-1049 ใช้ chain ID 212 อยู่ใน Hyperledger Besu ตั้งแต่ปี 2021 จนกระทั่ง Besu ถอดออกในปี 2023
translation: machine
---

Astor เป็น testnet สำหรับการขุดด้วย Keccak-256 (SHA3) แทน Ethash ซึ่งเป็นการเปลี่ยนแปลงที่ [[ecip-1049]] เสนอ [โพสต์เปิดตัว Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) ระบุชื่อมันไว้ในรายการ testnet ของ ETC ในปี 2019

> 2019 Genesis, Proof-of-Work แบบ SHA3, ไม่มีไคลเอนต์รองรับ, testnet เชิงทดลอง

Hyperledger Besu เพิ่มการตั้งค่า Astor เมื่อ 2021-03-14 โดยใช้ chain ID 212 และเปิดใช้ ECIP-1049 ตั้งแต่บล็อก genesis ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)) pull request ของ Core-Geth สำหรับการขุดแบบ Keccak มีการตั้งค่า Astor ที่ใช้ network ID และ chain ID 212 และถูกปิดโดยไม่ได้ merge ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)) บันทึกคอลนักพัฒนาหลักเมื่อ 2022-02-23 ระบุสถานะของงานไว้ดังนี้

> Besu รวมการรองรับ Astor ไว้แล้ว มี pull request สำหรับ core-Geth (และขุดบล็อกบน Astor ได้สำเร็จ) แต่ต้องปรับโครงสร้างบางส่วนให้สะอาดพอจะรวมเข้าไปได้

Besu ถอด Astor ออกพร้อมกับ Ropsten, Kiln และ Shandong ในเวอร์ชัน 23.1.0 ซึ่ง merge เมื่อ 2023-01-02 บันทึกการเปลี่ยนแปลงเรียกเครือข่ายเหล่านี้ว่าเครือข่ายที่เลิกสนับสนุนแล้ว ซึ่งต่อจากนี้ผู้ใช้ต้องจัดหาไฟล์ genesis เอง ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)) ECIP-1049 ถูกถอนเมื่อ 2022-05-20 โดยไม่เคยขึ้น mainnet และปัจจุบันทะเบียน ethereum-lists ให้ chain ID 212 กับเครือข่ายอื่นที่ไม่เกี่ยวข้อง ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json))
