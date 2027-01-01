---
title: "Angleichung der Spezifikation für Execution-Clients (Hard Fork Olympia)"
summary: "Entwurf mit den EIPs der Execution-Ebene aus Cancun, Prague und Osaka, die ETC-Clients übernehmen würden, ohne Änderungen an Gebührenmarkt, Blobs und Proof of Stake."
translation: machine
---

ECIP-1121 wurde am 2025-12-14 mit „Ethereum Classic Community“ als Autor angelegt. Er bezeichnet sich selbst als Abschluss auf der Execution-Ebene für das Olympia-Optionspaket, die ECIPs 1111 bis 1120.

Er führt EIPs aus den Ethereum-Upgrades [[cancun]], [[prague]] und [[fusaka]] auf, die weder Proof of Stake noch Blobs benötigen. Dazu gehören Transient Storage (EIP-1153), MCOPY (EIP-5656), die Änderung an SELFDESTRUCT aus EIP-6780, die Precompiles für BLS12-381 und secp256r1 (EIP-2537, EIP-7951), Set-Code-Transaktionen (EIP-7702), historische Block-Hashes im State (EIP-2935), der Opcode CLZ (EIP-7939) und die RPC-Methode eth_config (EIP-7910). Blob-EIPs wie EIP-4844 sind zurückgestellt, Beacon-Chain-EIPs sind weggelassen, und EIP-1559 sowie EIP-3198 bleiben den ECIPs zum Gebührenmarkt überlassen.

Der Beitrag zum Gebührenmarkt vom 2026-03-30 im ETC-Blog beschreibt ihn als „weitgehend unumstritten“ und als unabhängig von der Treasury-Debatte umsetzbar. Die Aktivierungsblöcke sind TBD (noch offen), und er ist ein Entwurf (Status Draft). [[ecip-1130]] deckt Ähnliches mit einem engeren Satz ab.
