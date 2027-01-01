---
title: "Statuscodes"
summary: "Die Statuscodes von FISSION, ein gemeinsamer Satz von Ein-Byte-Ergebniscodes für Smart Contracts im Stil der HTTP-Status, Final als bewährte Praxis für ETC."
translation: machine
---

Brooklyn Zelenka und Boris Mann von FISSION schrieben ECIP-1050 im Dezember 2018. Contracts geben als ersten Rückgabewert ein Status-Byte zurück. Das obere Nibble benennt eine Kategorie (allgemein, Berechtigung, Suchen oder Zuordnen, Verhandlung, Verfügbarkeit und weitere) und das untere Nibble einen Grund wie Fehlschlag, Erfolg oder Warten, sodass andere Contracts ohne menschliches Zutun reagieren und Wallets übersetzte Meldungen anzeigen können.

Die Codes stehen neben `revert` mit Begründung und erfordern keine Protokolländerung. ECIP-1050 ist ein ECBP (bewährte Praxis), und der Status ist Final.
