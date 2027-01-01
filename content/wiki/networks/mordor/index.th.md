---
title: Mordor Testnet
summary: testnet หลักของ Ethereum Classic เป็นเชน Proof of Work แบบ Etchash ใช้ chain ID 63 เปิดตัวในเดือนตุลาคม 2019 เพื่อแทนที่ Morden, Kensington และ Nazgul
translation: machine
---

Mordor ประกาศเมื่อ 2019-10-04 ในฐานะ testnet แบบ Proof of Work ด้วย Ethash ที่เปิดตัวอย่างเป็นธรรม (fair launch) ไคลเอนต์ ETC ทุกตัวรองรับ และตั้งใจให้แทนที่ testnet [[morden|Morden]], [[kensington|Kensington]] และ [[nazgul|Nazgul]] ([โพสต์เปิดตัว](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)) บล็อก genesis ลงวันที่ 2019-10-03 22:31 UTC ([บล็อก 0](https://etc-mordor.blockscout.com/block/0)) ปัจจุบันขุดด้วย Etchash เช่นเดียวกับ mainnet และการอัปเกรดของ ETC จะเปิดใช้บน Mordor ก่อนจะไปถึง [[mainnet]]

เหรียญคือ Mordor Ether (METC) ซึ่งแจกโดย faucet ที่อาสาสมัครดูแล หรือขุดเองบนเครื่องด้วย `geth --mordor --mine` ใน Core-Geth ([คู่มือ testnet](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)) ETC Cooperative ดูแล endpoint สาธารณะ `https://rpc.mordor.etccooperative.org` และ [[0xrpc]], [[etc-network-info]], [[thirdweb]] กับ [[blockscout-api-rpc|Blockscout]] มี endpoint ที่ไม่ต้องใช้คีย์ ส่วน [[tatum]], [[swiftnodes]], [[getblock]] และ [[routemesh]] ให้บริการ Mordor โดยต้องมีคีย์ฟรีหรือจำกัดอัตราการเรียกอย่างเข้มงวด Blockscout มี[เอ็กซ์พลอเรอร์](https://etc-mordor.blockscout.com) faucet ที่อยู่ในรายการ ethereum-lists คือ [HebeSwap](https://easy.hebeswap.com/#/faucet) และ [faucet.mordortest.net](https://faucet.mordortest.net) การตั้งค่าเก็บอยู่ที่ [github.com/mordortestnet](https://github.com/mordortestnet)

testnet แบบ Proof of Authority อย่าง [[kotti]] ซึ่งเลิกใช้งานแล้ว เคยทำงานคู่กับ Mordor จนกระทั่ง Core-Geth ถอดออกในเดือนกรกฎาคม 2023
