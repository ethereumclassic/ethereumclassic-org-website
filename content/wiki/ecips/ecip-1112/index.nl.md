---
title: De Sovereignty Vault
summary: Definieert de Sovereignty Vault, het permanente adres dat onder ECIP-1111 de inkomsten uit de base fee van ETC zou ontvangen, uitgerold als een standaard upgradebare proxy van OpenZeppelin.
translation: machine
---

[[cody-burns]] en [[chris-mercer]] maakten ECIP-1112 aan op 2025-07-04. De aankondiging van 2025-07-04 vermeldde de ECIP als "Olympia Treasury Contract", en de huidige tekst noemt het contract de Sovereignty Vault.

Het adres wordt in de ketenconfiguratie van de clients vastgelegd door de fork die [[ecip-1111]] activeert, terwijl de logica erachter upgradebaar blijft. De ECIP vereist een ongewijzigde `TransparentUpgradeableProxy` van OpenZeppelin waarvan de upgradebevoegdheid bij de constructie wordt ingesteld en niet kan worden verplaatst. Elke implementatie moet de besteedbare waarde uit het eigen saldo van het account halen, omdat de bijschrijving in de consensuslaag geen contractcode uitvoert en een interne teller nooit zou bijwerken.

Het contract moet zijn uitgerold en inspecteerbaar zijn, met het adres, de geverifieerde broncode en de rollentabel gepubliceerd, voordat er een activeringsblok wordt ingepland. ECIP-1112 voegt zelf geen consensusregels toe. Het bestuur over het saldo wordt aan andere ECIP's overgelaten, zoals [[ecip-1113]] en [[ecip-1114]]. Het is een Draft.
