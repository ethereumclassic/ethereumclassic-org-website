---
summary: De Ethereum-upgrade van 2025-12-03 die PeerDAS, een gaslimiet per transactie en de opcode CLZ toevoegde. Het concept ECIP-1121 noemt de EIP's voor de executielaag voor ETC, zonder blobs.
caption: Nodes nemen steekproeven van blobdata in plaats van alles te downloaden.
translation: machine
---

Fusaka (Fulu op de consensuslaag, Osaka op de executielaag) werd op Ethereum actief bij blok 23,935,694 op 2025-12-03 om 21:49 UTC. EIP-7607 somt de wijzigingen op. De belangrijkste is PeerDAS (EIP-7594), waarbij nodes steekproeven van blobdata nemen in plaats van alles te downloaden. Andere zijn een gaslimiet per transactie van 2^24 (EIP-7825), grenzen en hogere gaskosten voor `MODEXP` (EIP-7823, EIP-7883), een maximale blokgrootte van 10 MiB (EIP-7934), de opcode `CLZ` (EIP-7939) en een precompile voor secp256r1 (EIP-7951).

Ethereum Classic heeft Fusaka niet geactiveerd. [[ecip-1121]], een Draft voor de voorgestelde upgrade [[olympia]], noemt EIP-7825, EIP-7883, EIP-7910, EIP-7934, EIP-7935, EIP-7939 en EIP-7951 voor ETC-clients. Het stelt de blob-EIP's uit, sluit EIP-7917 uit omdat die met de beacon chain te maken heeft, en sluit eth/69 (EIP-7642) uit omdat die de total difficulty laat vallen. Er is geen activeringsblok vastgelegd.
