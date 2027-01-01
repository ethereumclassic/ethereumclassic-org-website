---
title: Spiral, upgrades van EVM en protocol
summary: De Meta-ECIP voor de Spiral hard fork, die op 2024-02-05 bij blok 19,250,000 EVM-wijzigingen uit Shanghai, zoals PUSH0, naar ETC bracht.
translation: machine
---

Christos Ziogas, [[diego-ll]] en [[meowsbits]] van de [[etc-cooperative]] maakten ECIP-1109 aan op 2023-05-10. De ECIP neemt vier EIP's over uit de [[shanghai]]-upgrade van Ethereum. Dat zijn EIP-3651 (warme COINBASE), EIP-3855 (de opcode PUSH0), EIP-3860 (een groottelimiet en gasmeting voor initcode) en EIP-6049 (een aankondiging dat SELFDESTRUCT wordt afgeschreven).

EIP-4399 (PREVRANDAO) en EIP-4895 (opnames van de beacon chain) ontbreken, omdat ze van Proof of Stake afhangen. Op ETC blijft de opcode 0x44 de moeilijkheid van het blok teruggeven.

Mordor activeerde de wijzigingen bij blok 9,957,000 in november 2023. Het mainnet volgde bij blok 19,250,000 op 2024-02-05 01:37 UTC, met [[core-geth]] v1.12.17 als de release met de ondersteuning. MESS werd op hetzelfde blok uitgeschakeld onder [[ecip-1110]]. De ECIP is Final.
