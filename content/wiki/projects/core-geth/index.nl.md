---
summary: Go-client voor Ethereum Classic en het Mordor-testnet, een downstream van go-ethereum die upstream releases overneemt, onderhouden door Diego LL.
translation: machine
---

Core-Geth is een downstream van [go-ethereum](https://github.com/ethereum/go-ethereum) die de RPC, CLI en opslagindeling van upstream behoudt en configuratie toevoegt voor Ethereum Classic, het Mordor-testnet en andere proof-of-work-ketens. Ethereum Classic Core kondigde hem op 2020-03-05 aan als een distributie van go-ethereum. Op 2020-05-21 publiceerde ETC Labs Core een handleiding voor nodebeheerders die van Parity naar Core-Geth overstapten.

De [[etc-cooperative]] maakte op 2021-12-22 bekend dat hij de ontwikkeling van Core-Geth financierde. [[diego-ll]] onderhoudt de client vandaag. Releases komen uit de repository `etclabscore/core-geth` onder de LGPL-3.0, met builds voor Linux, macOS, Windows en verschillende ARM-doelen. De nieuwste release op het moment van schrijven is v1.12.23, gepubliceerd op 2026-08-14, die de vertraagde decodering van p2p-berichten uit go-ethereum backport.

De client synchroniseert in snap- of full-modus en bewaart de volledige geschiedenis met `--gcmode archive`. De tekst van [[ecip-1100]] gebruikt `etclabscore/core-geth` als referentie-implementatie van MESS.

Het werk aan Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) staat op de branch `forks/wasp` en zit op 2026-12-28 nog in geen enkele release. De meeste nodes op het netwerk draaien Core-Geth, en de [PQAI-pagina](/pqai/) bevat de commando's voor de andere vier.
