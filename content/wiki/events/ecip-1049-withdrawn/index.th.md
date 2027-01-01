---
title: ถอนข้อเสนอ Keccak ECIP-1049
summary: เมื่อ 2022-05-20 Bob Summerwill ถอน ECIP-1049 ซึ่งเป็นข้อเสนอให้เปลี่ยน Proof of Work ของ ETC จาก Etchash เป็น Keccak-256 เพราะไม่มีการดำเนินงานอย่างจริงจังและไม่มีฉันทามติที่ชัดเจน
caption: ถอนการเปลี่ยนไปใช้ Keccak-256 และ ETC ยังคงใช้ Etchash
translation: machine
---

[[bob-summerwill]] เปิด pull request เมื่อ 2022-05-20 เพื่อถอน [[ecip-1049]] ซึ่งจะเปลี่ยน Etchash เป็น Keccak-256 เขาให้เหตุผลสามข้อ คือ "ไม่มีการดำเนินงานอย่างจริงจังในเรื่องนี้มาหลายเดือนแล้ว" "ไม่มีฉันทามติที่ชัดเจนในการเปิดใช้ฟีเจอร์นี้" และ "เรายังพลาดโอกาสที่จะเปลี่ยนผ่านก่อนเหตุการณ์ The Merge ของ Ethereum และกระแสแฮชเรตที่คาดว่าจะไหลทะลักเข้าสู่ ETC" ([PR 486](https://github.com/ethereumclassic/ECIPs/pull/486)) บรรณาธิการ ECIP [[r0n1n]] merge เมื่อ 21:35 UTC สองนาทีต่อมา r0n1n ปิด [pull request 465](https://github.com/ethereumclassic/ECIPs/pull/465) ซึ่ง r0n1n เป็นผู้เปิดเมื่อ 2022-02-20 เพื่อย้าย ECIP ฉบับนี้ไปสถานะ Rejected

[[antsankov]] และ Summerwill เป็นผู้เขียน และข้อเสนอนี้ลงวันที่ 2019-01-08 ([ECIP-1049](https://ecips.ethereumclassic.org/ECIPs/ecip-1049)) ใน Core Devs Call ครั้งที่ 22 Tsankov ก้าวลงจากบทบาทผู้ผลักดันข้อเสนอ และ Summerwill รับช่วงต่อ พร้อมได้เวลาปรับตัวบทให้ได้ตาม ECIP-1000 บันทึกของคอลระบุว่า "การขาดฉันทามติที่มีหลักฐานชัดเจน" คือ "ช้างในห้อง" ([ethereumclassic.org](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results)) หนึ่งเดือนต่อมา โพสต์ที่เขียนถึงนักขุด Ethash กล่าวว่าด้วยคอลครั้งนั้น เครือข่าย "ส่งสัญญาณต่อสาธารณะว่ายังคงสนับสนุนอัลกอริทึมการขุด ETChash ต่อไปตลอดอนาคตเท่าที่คาดการณ์ได้" ([ethereumclassic.org](https://ethereumclassic.org/blog/2022-03-18-etc-welcomes-ethash-miners))
