---
title: Fusaka
summary: Das Ethereum-Upgrade vom 2025-12-03, das PeerDAS, eine Gas-Obergrenze für Transaktionen und den Opcode CLZ brachte. Der Entwurf ECIP-1121 führt seine Execution-EIPs für ETC auf, ohne Blobs.
caption: Nodes prüfen Stichproben der Blob-Daten, statt alles herunterzuladen.
translation: machine
---

Fusaka (Fulu auf dem Consensus Layer, Osaka auf dem Execution Layer) wurde am 2025-12-03 um 21:49 UTC auf Ethereum bei Block 23,935,694 aktiviert. EIP-7607 listet die Änderungen auf. Die wichtigste ist PeerDAS (EIP-7594), bei dem Nodes Stichproben der Blob-Daten prüfen, statt alles herunterzuladen. Weitere sind eine Gas-Obergrenze je Transaktion von 2^24 (EIP-7825), Grenzen und höhere Gaskosten für `MODEXP` (EIP-7823, EIP-7883), eine Obergrenze der Blockgröße von 10 MiB (EIP-7934), der Opcode `CLZ` (EIP-7939) und ein Precompile für secp256r1 (EIP-7951).

Ethereum Classic hat Fusaka nicht aktiviert. [[ecip-1121]], ein Entwurf (Status Draft) für das vorgeschlagene [[olympia]]-Upgrade, führt EIP-7825, EIP-7883, EIP-7910, EIP-7934, EIP-7935, EIP-7939 und EIP-7951 für ETC-Clients auf. Er stellt die Blob-EIPs zurück, schließt EIP-7917 aus, weil es die Beacon Chain betrifft, und schließt eth/69 (EIP-7642) aus, weil es die Gesamtschwierigkeit streicht. Einen Aktivierungsblock legt er nicht fest.
