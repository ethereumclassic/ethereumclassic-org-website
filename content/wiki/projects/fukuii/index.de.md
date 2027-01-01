---
summary: "Execution-Client in Scala 3 von Chippr Robotics, eine Fortführung von IOHKs Mantis, der Ethereum Classic und Mordor nativ mit dem Proof of Work Etchash betreibt."
translation: machine
---

Fukuii führt Mantis weiter, den Scala-Client, den Input Output für Ethereum Classic geschrieben hat. [[chippr-robotics]] pflegt ihn. Er hat eine eigene Codebasis, baut also nicht auf go-ethereum, Reth, Nethermind oder Besu auf, und läuft auf Java 25 oder neuer.

Version 1.0.0 erschien am 2026-12-28. Sie speichert die Chain in einem neuen Layout, sodass ein Node, auf dem eine frühere Version lief, einmal neu synchronisieren muss. SNAP-Sync ist für Ethereum Classic und Mordor standardmäßig eingeschaltet. Das Release enthält die Wasp-Regeln aus [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) abgeschaltet, ohne Aktivierungsblock für eines der beiden Netzwerke. Ein Node braucht vor der Fork ein späteres Release.

JSON-RPC lauscht auf 127.0.0.1:8546, nicht auf 8545, wie es die meisten anderen Clients verwenden. Miner können sich über Stratum mit dem Node verbinden, das ausgeschaltet ist, bis es in der Konfiguration aktiviert wird. Das Projekt veröffentlicht einen Tarball, ein Zip, ein Java-Archiv, ein Ubuntu-Paket, einen Windows-Installer und ein signiertes Container-Image. Die [PQAI-Seite](/pqai/#fukuii) enthält die Befehle.
