---
title: Using MetaMask with ETC
summary: How to add the Ethereum Classic network (chain ID 61) to MetaMask through Chainlist or a custom network entry, then hold ETC and use ETC apps.
keywords: [metamask, add etc to metamask, chain id]
status: draft
order: 8
difficulty: beginner
platforms: [browser-extension]
authors: [donald-mcintyre]
sources:
  - https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/
  - {url: https://chainlist.org/chain/61, title: Ethereum Classic on Chainlist, date: 2026-10-27}
  - {url: https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/, title: How to Add a Custom Network RPC, date: 2026-10-27}
redirectFrom: [/knowledge/metamask]
seeAlso: [metamask, nifty-wallet, blockscout, rivet]
relations:
  partOf: [knowledge]
---

In MetaMask, open Networks and add a custom network. Choose a working mainnet RPC from the list and verify the details before saving. The screenshots below are from 2021.

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (optional): `ETC`
- Block Explorer URL (optional): `https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> This article was [created by Etherplan](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/). For more Ethereum Classic tutorials, theory, and cryptocurrency concepts, please check out [etherplan.com](https://etherplan.com).

## Step 1: Log Into MetaMask

The first step is to log in to unlock your MetaMask.

![Step 1](./01.png)

## Step 2: View Initial Screen

You will see your normal initial screen. In this case the default network is Ethereum (ETH) and your account will be shown as usual. As you use other networks, they will show as the default when you unlock your MetaMask if they were the last ones used.

In my case, it shows Ethereum as the initial network, and I have a zero balance in my ETH account `0x48c1...EfF3`.

![Step 2](./02.png)

## Step 3: Open the Networks Dropdown Menu

The next step is to open the networks dropdown menu. You can do this by clicking on the bar where you see the default network.

As it may be seen above, the default list of networks is the Ethereum mainnet and its most popular testnets.

The “Local Host 8545” would be a connection to an Ethereum node if you were running one in your machine.

“Custom RPC” is the option to add custom networks, in this case ETC.

“RPC” stands for “remote procedure call”, which is the term for the protocol machines use for programs to call other programs in remote machines.

![Step 3](./03.png)

## Step 4: Select Custom RPC

So, the next step is to click on “Custom RPC”.

![Step 4](./04.png)

## Step 5: View the New Network Form

After selecting “Custom RPC” you will see the form to add a network. It has a security message at the top and five options with empty fields to enter the new network you want to use:

- Network Name: The name of the network you want to add.
- New RPC URL: A URL for the network RPC you want to add.
- Chain ID: The ID to send and direct transactions to the network you want to add.
- Currency Symbol (optional): The currency symbol of the network you want to add. For example, “ETH” is the symbol for Ethereum, and “ETC” is the symbol for Ethereum Classic.
- Block Explorer URL (optional): MetaMask has links to blockchain explorers per network to check account history, new transactions sent, and balances on them, so here you would add a block explorer for the network you want to add.

![Step 5](./05.png)

## Step 6: Enter the Ethereum Classic Network Information

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (optional): `ETC`
- Block Explorer URL (optional): `https://etc.blockscout.com`

## Step 7: View Ethereum Classic in the Networks Dropdown Menu

Once ETC is added, you will see in the networks dropdown menu that it is added to the list of networks.

![Step 7](./07.png)

## Step 8: You May View Your Same Account but on ETC

If you go to your account, you will notice that it is the same as your ETH account. In my case, it is the same `0x48c1...EfF3` account.

This is because both ETH and ETC use the same account format, so accounts on Ethereum may also be used in Ethereum Classic.

In fact, you may remember that I had a zero balance in my ETH account, but now a balance of 1 ETC may be seen in the same account, but on Ethereum Classic. This is because I sent 1 ETC to this account in the Ethereum Classic network for this demonstration.

Note also that the ETC network is now the one showing in the networks bar, and the “ETC” symbol is now used to show the balance.

![Step 8](./08.png)

## Step 9: You May Move Back to Ethereum With the Same Account

So, as both networks use the same account format you may move back to the Ethereum mainnet and you will be able to see your ETH account with the same number again.

![Step 9](./09.png)

## Step 10: You May Move Back to Ethereum Classic With the Same Account

To use the ETC network, simply select Ethereum Classic again in the networks dropdown menu where you will see your ETC balances again.

![Step 10](./10.png)

//

I wish you success investing in and using ETC!

---

**Code is Law**

## Current Network Details

The screenshots above date from March 2021 and the MetaMask menus have changed since. MetaMask's support pages now describe two routes. One is "Add a custom network" under Networks. The other is connecting the wallet on Chainlist and clicking "Add Chain". MetaMask notes that it does not maintain Chainlist's data, so check the details before approving. The Ethereum Classic entry on Chainlist uses chain ID 61 (0x3d) and the symbol ETC, and lists https://etc.blockscout.com as a Blockscout explorer. The older blockscout.com/etc/mainnet address from step 6 has moved there. Networks added on the extension do not sync to MetaMask Mobile, so add ETC on each device.
