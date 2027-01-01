---
summary: "Plugin die de protocolregels van Ethereum Classic aan Hyperledger Besu toevoegt, zodat Besu ETC kan synchroniseren en valideren."
translation: machine
---

Betc is de Besu ETC Plugin. Hij voegt de regels van Ethereum Classic en Mordor toe aan [Besu](https://github.com/hyperledger/besu), een in Java geschreven Ethereum-client. De plugin heeft uitbreidingspunten nodig die de upstreamversie van Besu niet heeft, dus de archieven bevatten een Besu die is gebouwd uit de fork [besu-etc/besu](https://github.com/besu-etc/besu).

Versie 26.6.1-etc is uitgebracht op 2026-07-03 en dekt de regels tot en met Spiral. Ze is gebouwd op Besu 26.6.1, de laatste lijn voordat Besu Proof of Work verwijderde. Een pre-release van de plugin op een nieuwere Besu, met eigen Proof-of-Work-controles, staat op dezelfde pagina. Geen van beide ondersteunt Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) al.
