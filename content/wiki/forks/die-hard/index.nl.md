---
summary: De ETC-upgrade van 2017-01-13 bij blok 3,000,000. Ze bevroor de difficulty bomb, prijsde EXP opnieuw en voegde replaybescherming uit EIP-155 toe met chain ID 61.
caption: Pauzeert de bomb en voegt chain ID 61 toe.
translation: machine
---

Die Hard werd actief bij blok 3,000,000 op 2017-01-13 en bundelde drie wijzigingen.

De eerste is [[ecip-1010]] van Igor Artamonov, die de difficulty bomb pauzeerde. Van blok 3,000,000 tot 5,000,000 bleef de exponent van de bomb vast op 28, en vanaf 5,000,000 zou hij weer gaan groeien, 20 stappen (2,000,000 blokken) achter op het oorspronkelijke schema. Het doel was tijd te winnen voor latere beslissingen over monetair beleid en consensus. De bomb werd voorgoed verwijderd in [[defuse-difficulty-bomb]].

De tweede is EIP-155, die een chain ID in ondertekende transacties zet, zodat ze niet op een andere keten kunnen worden afgespeeld. Ethereum Classic gebruikt chain ID 61. De derde is EIP-160, die de gaskosten van de opcode `EXP` verhoogde.

De aankondiging: [ETC Weekly Newsletter : Die Hard Fork Update Successful!](/blog/2017-01-17-die-hard-fork-upgrade/).
