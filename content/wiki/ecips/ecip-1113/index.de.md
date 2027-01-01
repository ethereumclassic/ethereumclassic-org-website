---
title: "Governance-Rahmen der Olympia DAO"
summary: "Entwurf eines Governance-Rahmens für die Olympia DAO mit Governor, Abstimmungsmodul und Timelock, der der einzige Weg wäre, Mittel aus der Olympia Treasury auszugeben."
translation: machine
---

[[cody-burns]] und [[chris-mercer]] legten ECIP-1113 am 2025-07-04 an. Er spezifiziert einen modularen Governor, ein Abstimmungsmodul, einen Timelock und einen Executor nach dem Vorbild der Governor- und Timelock-Contracts von OpenZeppelin. Zusammen bilden sie den einzigen Aufrufer, der die Auszahlungsschnittstelle der Treasury aus [[ecip-1112]] nutzen darf.

Die Olympia DAO startet ohne Governance-Token. Änderungen am Abstimmungsmodell, an Parametern oder Modulen laufen über Olympia Improvement Proposals (OIPs), einen Prozess, den dieser ECIP definiert. Er beschreibt außerdem optionale Module für Notfallpause und Ausführungsschutz sowie Pipelines für Unter-DAOs mit delegierten Ausgabenbereichen.

Finanzierungsanträge folgen [[ecip-1114]]. Der ECIP liegt auf der Anwendungsebene, braucht keine eigene Konsensänderung und ist ein Entwurf (Status Draft).
