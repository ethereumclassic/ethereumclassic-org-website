---
summary: De tweede van twee geplande PQAI-forks op ETC. Ze voegt frame transactions toe, waarmee een account post-kwantumhandtekeningen kan gebruiken. Het doel is Q2 2027.
caption: Accounts kunnen overstappen op post-kwantumhandtekeningen.
translation: machine
---

Stinger is de tweede fork in het PQAI-plan en volgt op [[wasp]]. [[ecip-1133|ECIP-1133]], van [[cody-burns]], [[diego-ll]] en [[istora-mandiri]], specificeert haar. Het is een Draft waarvan de auteurs verwachten dat die nog verandert, en de blokken voor Mordor en het mainnet zijn TBD.

Het hoofdonderdeel is EIP-8141, frame transactions, die Ethereum plant voor zijn [[hegota]]-upgrade. Een frame transaction wordt goedgekeurd door de eigen code van het account of door een verifier in het protocol, en een van de twee verifiers is leanSPHINCS, een post-kwantumhandtekeningschema. Met EIP-7851 kan een account zijn oude ECDSA-sleutel definitief uitschakelen. Overstappen is de eigen keuze van elk account, en een bestaand account kan zijn adres behouden.

De andere tien EIP's zijn EIP's waar frame transactions van afhangen, de meeste uit de Amsterdam-upgrade van Ethereum (zie [[glamsterdam]]). De gaskosten voor het aanmaken van state staan nog open, omdat de cijfers van Ethereum niet passen bij de blokgaslimiet van ongeveer 8 miljoen van ETC.

Het doel voor Stinger is Q2 2027, en ze kan niet vóór Wasp actief worden. ECIP-1133 houdt haar ook van Mordor af totdat Ethereum de versie van EIP-8141 vastlegt die het gaat activeren.
