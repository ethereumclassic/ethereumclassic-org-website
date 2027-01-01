---
title: "Verfahren für Finanzierungsanträge bei Ethereum Classic"
summary: "Definiert die Ethereum Classic Funding Proposals (ECFPs), das erlaubnisfreie Verfahren, um Mittel aus der Olympia Treasury zu beantragen, darüber abzustimmen und sie auszuzahlen."
translation: machine
---

[[cody-burns]] und [[chris-mercer]] legten ECIP-1114 am 2025-07-04 an. Jeder kann einen ECFP einreichen, der eine Kennung, einen Empfänger, einen Betrag und Metadaten enthält. Ein Antrag geht von der Einreichung über eine Abstimmung der Olympia DAO nach [[ecip-1113]] zur Ausführung mit Timelock.

Jede Auszahlung ist an einen Hash ihrer Off-Chain-Metadaten gebunden, und die Treasury sieht nur undurchsichtige Werte für Ziel, Betrag und Calldata. Gegen Spam legt der ECIP Beteiligungsschwellen, Wartezeiten zwischen Einreichungen und Prüffristen für Entwürfe fest. Er beschreibt auch eine optionale Ethereum Classic DAO LLC, registriert in Wyoming, die Zahlungen in Fiatgeld abwickelt, aber keine Befugnis über die Treasury hat.

ECIP-1114 fügt keine Konsenslogik hinzu und ist ein Entwurf (Status Draft).
