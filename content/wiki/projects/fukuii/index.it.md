---
summary: Client di esecuzione in Scala 3 di Chippr Robotics, continuazione di Mantis di IOHK, che supporta nativamente Ethereum Classic e Mordor con la Proof of Work Etchash.
translation: machine
---

Fukuii prosegue Mantis, il client in Scala che Input Output ha scritto per Ethereum Classic. Lo mantiene [[chippr-robotics]]. È una base di codice a sé, non costruita su go-ethereum, Reth, Nethermind o Besu, e funziona con Java 25 o successivo.

La versione 1.0.0 è uscita il 2026-12-28. Memorizza la catena con una nuova struttura, quindi un nodo che eseguiva una versione precedente deve sincronizzarsi di nuovo una volta. La sincronizzazione SNAP è attiva per impostazione predefinita per Ethereum Classic e Mordor. La versione contiene le regole Wasp di [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) disattivate, senza blocco di attivazione per nessuna delle due reti. Un nodo ha bisogno di una versione successiva prima del fork.

JSON-RPC è in ascolto su 127.0.0.1:8546, non sulla 8545 usata dalla maggior parte degli altri client. I miner possono connettersi al nodo tramite Stratum, che resta disattivato finché non viene abilitato nella configurazione. Il progetto pubblica un tarball, uno zip, un archivio Java, un pacchetto Ubuntu, un installer per Windows e un'immagine container firmata. La [pagina PQAI](/pqai/#fukuii) riporta i comandi.
