---
summary: "Plugin, das Hyperledger Besu um die Protokollregeln von Ethereum Classic erweitert, damit Besu ETC synchronisieren und validieren kann."
translation: machine
---

Betc ist das Besu-ETC-Plugin. Es ergänzt [Besu](https://github.com/hyperledger/besu), einen in Java geschriebenen Ethereum-Client, um die Regeln von Ethereum Classic und Mordor. Dafür braucht es Erweiterungspunkte, die Besu im Upstream nicht hat, deshalb enthalten die Archive ein Besu, das aus dem Fork [besu-etc/besu](https://github.com/besu-etc/besu) gebaut wurde.

Version 26.6.1-etc erschien am 2026-07-03 und deckt die Regeln bis Spiral ab. Sie baut auf Besu 26.6.1 auf, der letzten Linie, bevor Besu Proof of Work entfernte. Auf derselben Seite steht eine Vorabversion des Plugins auf einem neueren Besu mit eigenen Proof-of-Work-Prüfungen. Keine der beiden unterstützt bisher Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)).
