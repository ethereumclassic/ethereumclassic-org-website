---
title: Nanominer
summary: A closed-source multi-algorithm GPU and CPU miner from the Nanopool team that mines ETC on Etchash, its default algorithm, for a 1% dev fee.
status: stub
categories: [mining-software]
links:
  - {kind: homepage, url: https://nanominer.org/}
  - {kind: docs, url: https://github.com/nanopool/nanominer/blob/master/README.md}
  - {kind: repo, url: https://github.com/nanopool/nanominer/releases, label: Releases}
platforms: [windows, linux]
mining-software:
  gpus: [amd, nvidia]
sources:
  - {url: https://nanominer.org/, title: nanominer}
  - {url: https://github.com/nanopool/nanominer, title: nanominer on GitHub}
  - {url: https://github.com/nanopool/nanominer/releases, title: nanominer releases}
seeAlso: [nanopool]
---

nanominer is distributed through the nanopool GitHub organisation, which holds the README and binaries but no source code ([repo](https://github.com/nanopool/nanominer)). Etchash is its default algorithm, and for ETC entering a wallet address is enough to start mining. The dev fee on Etchash is 1%, taken once every two hours. It runs on Windows x64 and Linux, on AMD, Nvidia and Intel Arc GPUs.
