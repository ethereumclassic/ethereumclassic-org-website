---
title: "Sovereignty Vault"
summary: "Definiert das Sovereignty Vault, die dauerhafte Adresse, die unter ECIP-1111 die Base-Fee-Einnahmen von ETC erhalten würde, bereitgestellt als unveränderter Upgradeable Proxy von OpenZeppelin."
translation: machine
---

[[cody-burns]] und [[chris-mercer]] legten ECIP-1112 am 2025-07-04 an. Die Ankündigung vom 2025-07-04 führte ihn als „Olympia Treasury Contract“, und der aktuelle Text nennt ihn das Sovereignty Vault.

Die Adresse wird durch die Fork, die [[ecip-1111]] aktiviert, in der Chain-Konfiguration der Clients festgeschrieben, während die Logik dahinter aktualisierbar bleibt. Der ECIP verlangt einen unveränderten `TransparentUpgradeableProxy` von OpenZeppelin, dessen Upgrade-Berechtigung bei der Erstellung festgelegt wird und nicht verschoben werden kann. Jede Implementierung muss das verfügbare Guthaben aus dem Kontostand selbst ermitteln, weil die Gutschrift auf der Konsensebene keinen Contract-Code ausführt und einen internen Zähler nie aktualisieren würde.

Der Contract muss bereitgestellt und überprüfbar sein, mit veröffentlichter Adresse, verifiziertem Quellcode und Rollentabelle, bevor ein Aktivierungsblock angesetzt wird. ECIP-1112 fügt keine eigenen Konsensregeln hinzu. Die Verwaltung des Guthabens bleibt anderen ECIPs überlassen, etwa [[ecip-1113]] und [[ecip-1114]]. Er ist ein Entwurf (Status Draft).
