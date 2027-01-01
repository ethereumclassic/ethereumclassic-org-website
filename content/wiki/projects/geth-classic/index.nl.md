---
summary: "Go-client voor ETC van Diego LL die upstream go-ethereum volgt en native ondersteuning toevoegt voor het ETC-mainnet (--classic) en Mordor."
translation: machine
---

Getc, kort voor Go Ethereum Classic, is een fork van [go-ethereum](https://github.com/ethereum/go-ethereum) die de actuele releases volgt en de regels van Ethereum Classic en Mordor toevoegt. [[diego-ll]] onderhoudt Getc, en ook [[core-geth]], dat op een oudere go-ethereum is gebaseerd. De Classic Geth-releases van 2016 tot 2019 kwamen uit een eerdere, aparte fork.

Versie v1.17.12-etc.1 is uitgebracht op 2026-12-23 voor Linux, macOS en Windows. Ze mikt bij het minen op een blokgaslimiet van 8 miljoen en voegt de `trace_`-API toe. De consensusregels zijn niet veranderd.

Ze opent zonder nieuwe synchronisatie een datadirectory die Core-Geth met de standaardinstellingen heeft gemaakt, maar de eerste start herschrijft de opgeslagen instellingen, dus maak eerst een back-up van de map. Stel `--datadir` in, omdat de standaardmap dezelfde is als die van het gewone Geth. De regels voor Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) staan op de branch `forks/wasp` en zitten nog in geen release. De [PQAI-pagina](/pqai/#geth-classic) bevat de commando's.
