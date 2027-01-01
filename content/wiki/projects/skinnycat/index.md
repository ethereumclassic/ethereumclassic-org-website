---
title: skinnyCAT
aliases: [skinnycat.classix.dev, scETC]
summary: Educational demo of quantum-safe payments on Ethereum Classic, in which wrapped ETC is moved by leanSPHINCS signatures that an ordinary contract checks. Unaudited and meant for tiny amounts.
iconBackground: dark
status: draft
categories: [dapp]
links:
  - {kind: homepage, url: https://skinnycat.classix.dev}
  - {kind: blog, url: https://classix.dev/skinnycat, label: The First Payment Using a Quantum-Safe Signature on Ethereum Classic}
  - {kind: repo, url: https://github.com/classix-dev/skinnyCAT}
  - {kind: explorer, url: https://etc.blockscout.com/address/0x18246174c60D33997A2Dbfe167EE6af4B5cf2909}
platforms: [web]
trust:
  openSource:
    repo: https://github.com/classix-dev/skinnyCAT
sources:
  - {url: https://classix.dev/skinnycat, title: The First Payment Using a Quantum-Safe Signature on Ethereum Classic, date: 2026-11-16}
  - {url: https://skinnycat.classix.dev, title: skinnyCAT, date: 2026-11-30}
  - https://github.com/classix-dev/skinnyCAT
  - https://etc.blockscout.com/tx/0x120ca292224e17de96101e2ff3f34966a9e601001cc2519a73219bbbf055c4ad
  - https://etc.blockscout.com/address/0x18246174c60D33997A2Dbfe167EE6af4B5cf2909
  - https://etc.blockscout.com/address/0xafdAC7394b7e73b231bCf364EcB1bcB31F37e13d
  - {url: https://cc.ethereumclassic.org/calls/63, title: ETC Community Call 63, date: 2026-11-20}
  # Logo: the cat from https://skinnycat.classix.dev/favicon.svg
added: 2026-11-30
dapp:
  kinds: [other]
  contracts:
    - {address: "0x18246174c60D33997A2Dbfe167EE6af4B5cf2909", label: scETC}
    - {address: "0xafdAC7394b7e73b231bCf364EcB1bcB31F37e13d", label: leanSPHINCS verifier}
seeAlso: [community-call-63]
relations:
  maintainedBy: [classix]
---

[[classix]] published skinnyCAT on 2026-11-16 with the post [The First Payment Using a Quantum-Safe Signature on Ethereum Classic](https://classix.dev/skinnycat). The site says of itself

> An educational demo, not a production app. It isn't audited, so use tiny amounts.

The page makes two leanSPHINCS keys in the browser, one for a cat named Alice and one for a cat named Bob. leanSPHINCS is a hash-based signature scheme from the SPHINCS+ family. The cats hold scETC, wrapped ETC in a ledger contract that only such keys can move. A deposit sends ETC to a key, and from then on each transfer or withdrawal is a message signed by that key, which any account can submit for a fee the signer sets. A browser wallet pays the gas. The post says the contract and its verifier stay inside the opcodes of [[spiral]], so they needed no fork, and that neither has an owner or an admin.

The first payment was made on 2026-11-16 00:52:16 UTC in block 25,742,237, in [transaction 0x120ca292…c4ad](https://etc.blockscout.com/tx/0x120ca292224e17de96101e2ff3f34966a9e601001cc2519a73219bbbf055c4ad). It deposited 0.01 ETC, sent 0.004 scETC from Alice to Bob and used 337,467 gas. Classix calls it the first payment on ETC made with a quantum-safe signature, and the post describes the search of the chain's history behind that claim, with its limits.

> If you know of an earlier post-quantum signature on ETC, tell us and we'll correct this post.

A signature is 7,740 bytes. The post puts its cost at about 123,000 gas of calldata and another 86,000 gas to verify. It also lists what the demo leaves open. The parameters follow a leanSPHINCS specification that is not final, the wallet that pays gas still signs with ECDSA, and only funds held in scETC are covered.

skinnyCAT was a topic of [[community-call-63]] on 2026-11-20.
