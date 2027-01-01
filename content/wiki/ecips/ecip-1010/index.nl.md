---
title: De ontploffing van de difficulty bomb uitstellen
summary: Zette de difficulty bomb stil tussen blok 3,000,000 en 5,000,000. Actief geworden in de Die Hard-fork op 2017-01-13 en later vervangen door volledige verwijdering.
translation: machine
---

ECIP-1010, geschreven door [[igor-artamonov]] en aangemaakt op 2016-09-13, bevroor de exponentiële term van de moeilijkheidsformule op de waarde van blok 3,000,000 (2^28) tot blok 5,000,000. Daarna zou de bomb weer gaan groeien, 20 stappen van 100,000 blokken naar achteren verschoven. Het verklaarde doel was ontwikkelaars ongeveer een jaar de tijd te geven om het monetair beleid, de replaybescherming en andere wijzigingen af te ronden voordat de bomb als laatste stap werd verwijderd.

De wijziging ging live in de [[die-hard]]-fork bij blok 3,000,000 op 2017-01-13, samen met de replaybescherming van EIP-155 en de herprijzing van EXP uit EIP-160. De bomb is bij blok 5,900,000 voorgoed verwijderd door [[ecip-1041]] in de [[defuse-difficulty-bomb]]-fork.
