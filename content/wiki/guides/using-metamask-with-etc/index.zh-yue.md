---
title: 用 MetaMask 管理 ETC
summary: 將 Ethereum Classic 加入 MetaMask，轉 ETC 之前核對鏈 ID。
translation: machine
---

打開 MetaMask 嘅網絡設定，揀新增自訂網絡。喺清單複製一個用到嘅主網 HTTPS 地址，儲存之前核對以下資料。

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (optional): `ETC`
- Block Explorer URL (optional): `https://etc.blockscout.com`

你亦可以將銀包連去 [Chainlist](https://chainlist.org/chain/61)，再揀 Add Chain。Chainlist 嘅資料唔係由 MetaMask 管理，批准之前記得核對。

[MetaMask Support](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

> [Etherplan](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/) · 下面係 2021 年舊版選單嘅截圖。

## 步驟 1 · 解鎖 MetaMask

輸入密碼打開銀包。

![步驟 1 · 解鎖 MetaMask](./01.png)

## 步驟 2 · 睇吓主畫面

銀包會顯示上次用嘅網絡。例子入面嘅戶口 `0x48c1...EfF3` 有 0 ETH。

![步驟 2 · 睇吓主畫面](./02.png)

## 步驟 3 · 打開網絡選單

撳網絡名。Local Host 8545 係連接本機節點用嘅。RPC 即係遠端程序呼叫。

![步驟 3 · 打開網絡選單](./03.png)

## 步驟 4 · 揀 Custom RPC

新版介面要揀新增自訂網絡。

![步驟 4 · 揀 Custom RPC](./04.png)

## 步驟 5 · 睇吓新增網絡表格

睇清楚安全提示，再搵出網絡名、RPC 網址、鏈 ID、貨幣代號同區塊瀏覽器欄位。

![步驟 5 · 睇吓新增網絡表格](./05.png)

## 步驟 6 · 填入 Ethereum Classic 資料

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (optional): `ETC`
- Block Explorer URL (optional): `https://etc.blockscout.com`

核對之後儲存。

## 步驟 7 · 檢查網絡清單

選單應該會見到 Ethereum Classic。

![步驟 7 · 檢查網絡清單](./07.png)

## 步驟 8 · 睇返 ETC 網絡嘅同一個戶口

例子入面呢個戶口喺 Ethereum Classic 收到 1 ETC，ETH 餘額仍然係零。

![步驟 8 · 睇返 ETC 網絡嘅同一個戶口](./08.png)

## 步驟 9 · 轉返 Ethereum

揀 Ethereum 主網就睇到 ETH 餘額。

![步驟 9 · 轉返 Ethereum](./09.png)

## 步驟 10 · 轉返 Ethereum Classic

再揀 Ethereum Classic 就睇到 ETC 餘額。

![步驟 10 · 轉返 Ethereum Classic](./10.png)

## 最新網絡資料

喺銀包揀 Ethereum Classic。同一個戶口喺 Ethereum 同 Ethereum Classic 嘅地址一樣，但係餘額分開計。想轉返去就喺選單切換網絡。瀏覽器擴充功能同手機程式要分開設定。
