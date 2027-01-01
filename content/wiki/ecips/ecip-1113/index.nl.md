---
title: Bestuurskader voor Olympia DAO
summary: Een conceptbestuurskader voor Olympia DAO, met een Governor, stemmodule en timelock die de enige weg zouden zijn om uit de Olympia-schatkist uit te geven.
translation: machine
---

[[cody-burns]] en [[chris-mercer]] maakten ECIP-1113 aan op 2025-07-04. De ECIP specificeert een modulaire Governor, een stemmodule, een timelock en een uitvoerder, gemodelleerd naar de Governor- en Timelock-contracten van OpenZeppelin. Samen vormen ze de enige aanroeper die de opname-interface van de schatkist uit [[ecip-1112]] mag gebruiken.

Olympia DAO start zonder governance-token. Wijzigingen in het stemmodel, de parameters of de modules lopen via Olympia Improvement Proposals (OIP's), een proces dat deze ECIP definieert. De ECIP beschrijft ook optionele modules voor noodpauze en uitvoeringsbewaking, en pijplijnen met child-DAO's voor gedelegeerde uitgavengebieden.

Financieringsaanvragen volgen [[ecip-1114]]. De ECIP bevindt zich in de applicatielaag, vraagt zelf geen consensuswijziging en is een Draft.
