---
title: replay attack เล่นงานกระดานเทรด
summary: นับตั้งแต่ The DAO fork เมื่อ 2016-07-20 ธุรกรรมที่ลงนามสำหรับเชนหนึ่งถูกนำไปเล่นซ้ำบนอีกเชน และ Yunbi รายงานว่าสูญเสีย 40,000 ETC
caption: การถอนเงินบนเชนหนึ่งถูกคัดลอกไปยังอีกเชน
translation: machine
---

หลัง [[dao-fork]] เมื่อ 2016-07-20 ทั้งสองเชนทำงานบนไคลเอนต์ชุดเดียวกัน ธุรกรรมที่กระจายออกไปบนเชนหนึ่งจึงถูกบรรจุลงในอีกเชนได้ ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)) เมื่อ 2016-07-29 CoinDesk รายงานว่ามีเทรดเดอร์ใช้ [[coinbase]] เพื่อรับ ETC "ฟรี" ตามขั้นตอนที่เผยแพร่ทั่วไป Yunbi กล่าวว่าสูญเสีย 40,000 ETC จากช่องโหว่ replay และจะรับผิดชอบความเสียหายเอง BTC-e กล่าวว่า ETC ที่ถือไว้ถูกถอนจนเกลี้ยงเมื่อผู้ใช้ย้ายเงินไปยัง [[poloniex]] และประกาศว่า "Ethereum Classic ในสถานการณ์ปัจจุบันเป็นการหลอกลวง" Poloniex และ [[kraken]] สร้างที่อยู่ใหม่เพื่อไม่ให้ผู้ใช้ส่งเงินบนทั้งสองเชน ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide))

Zsolt Felföldi ผู้ทำงานกับไคลเอนต์ภาษา Go ของ Ethereum บอก CoinDesk ว่า "การแยกสองเครือข่ายนี้ออกจากกันไม่เคยอยู่ในแผนจริง ๆ" [[arvicco]] กล่าวว่าฝ่ายที่ fork ออกไป "มีหน้าที่ต้องทำให้การแยกนั้นสะอาด" และไม่ควร "ผลักภาระไปให้ฝ่ายที่ยังอยู่ในฉันทามติ" ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)) Bill Shihara ซีอีโอของ [[bittrex]] กล่าวว่า "กระดานเทรดบางแห่งสูญเสียโทเคนของผู้ใช้จาก replay attack" ([CoinIdol](https://coinidol.com/ethereum-classic-war-at-the-cryptocurrency-exchanges/)) ใน AMA บน Reddit ที่ Bitcoinist รายงานเมื่อ 2016-08-11 นั้น Rob-coinbase จากทีมความปลอดภัยของ Coinbase เขียนว่า "ETC มูลค่าราว 40k USD ถูกทำ replay attack ใส่เรา" และกู้คืนให้ลูกค้าได้ครบแล้ว ([Bitcoinist](https://bitcoinist.com/brian-armstrong-coinbase-ethereum/))

ETC ได้รับการอัปเดตเพื่อแก้ปัญหาการเล่นซ้ำธุรกรรมเมื่อ 2017-01-13 ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)) ในการอัปเกรด [[die-hard]]
