---
title: Atlantis
summary: The 2019-09-12 ETC upgrade at block 8,772,000 that added the Spurious Dragon and Byzantium changes, among them REVERT, STATICCALL and receipt status codes.
status: draft
chain: etc
block: 8772000
date: 2019-09-12
ecips: [ecip-1054]
symbol: tabler/trident
caption: Brings in the Byzantium EVM changes.
adopts: [byzantium, spurious-dragon]
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1054
  - {url: https://etc.blockscout.com/block/8772000, title: "ETC block 8,772,000, mined 2019-09-12 14:20 UTC", date: 2019-09-12}
seeAlso: [agharta]
---

Atlantis brought the outstanding Spurious Dragon and Byzantium changes from Ethereum to Ethereum Classic. It activated at block 8,772,000 on 2019-09-12, as specified in [[ecip-1054]] by meowsbits.

It enabled ten EIPs. From Spurious Dragon came state-trie clearing (EIP-161) and the contract code size limit (EIP-170). From Byzantium came the `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` and `STATICCALL` opcodes, the `alt_bn128` and modular exponentiation precompiles, transaction status codes in receipts (EIP-658) and a difficulty adjustment that counts uncles (EIP-100).

Constantinople features were left out on purpose so these changes could be tested on their own. They followed in [[agharta]]. Before mainnet, Atlantis ran on [[kensington|Kensington]] at block 100, [[kotti]] at 716,617 and [[morden|Morden Classic]] at 4,729,274 in June and July 2019.

The announcement: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
