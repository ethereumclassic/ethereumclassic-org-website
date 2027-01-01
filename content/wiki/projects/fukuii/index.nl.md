---
summary: "Uitvoeringsclient in Scala 3 van Chippr Robotics, een voortzetting van Mantis van IOHK, die Ethereum Classic en Mordor native draait met Etchash Proof of Work."
translation: machine
---

Fukuii zet Mantis voort, de Scala-client die Input Output voor Ethereum Classic schreef. [[chippr-robotics]] onderhoudt de client. Het is een eigen codebase, niet gebouwd op go-ethereum, Reth, Nethermind of Besu, en de client draait op Java 25 of nieuwer.

Versie 1.0.0 is uitgebracht op 2026-12-28. Ze slaat de keten in een nieuwe indeling op, dus een node die een eerdere versie draaide, moet één keer opnieuw synchroniseren. SNAP-synchronisatie staat standaard aan voor Ethereum Classic en Mordor. De release bevat de Wasp-regels van [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) uitgeschakeld, zonder activeringsblok voor een van beide netwerken. Een node heeft vóór de fork een latere release nodig.

JSON-RPC luistert op 127.0.0.1:8546, niet op de 8545 die de meeste andere clients gebruiken. Miners kunnen via Stratum verbinding maken met de node, dat uitstaat totdat het in de configuratie wordt aangezet. Het project publiceert een tarball, een zip, een Java-archief, een Ubuntu-pakket, een Windows-installatieprogramma en een ondertekende container-image. De [PQAI-pagina](/pqai/#fukuii) bevat de commando's.
