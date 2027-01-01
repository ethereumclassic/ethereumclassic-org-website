---
summary: De ETC-upgrade van 2019-09-12 bij blok 8,772,000 die de wijzigingen uit Spurious Dragon en Byzantium toevoegde, waaronder REVERT, STATICCALL en statuscodes in receipts.
caption: Brengt de EVM-wijzigingen uit Byzantium.
translation: machine
---

Atlantis bracht de openstaande wijzigingen uit Spurious Dragon en Byzantium van Ethereum naar Ethereum Classic. De upgrade werd actief bij blok 8,772,000 op 2019-09-12, zoals vastgelegd in [[ecip-1054]] door meowsbits.

Ze zette tien EIP's aan. Uit Spurious Dragon kwamen het opschonen van de state-trie (EIP-161) en de maximale grootte van contractcode (EIP-170). Uit Byzantium kwamen de opcodes `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` en `STATICCALL`, de precompiles voor `alt_bn128` en modulaire machtsverheffing, statuscodes van transacties in receipts (EIP-658) en een aanpassing van de moeilijkheid die uncles meetelt (EIP-100).

Functies uit Constantinople werden bewust weggelaten, zodat deze wijzigingen op zichzelf getest konden worden. Ze volgden in [[agharta]]. Voor het mainnet draaide Atlantis in juni en juli 2019 op [[kensington|Kensington]] bij blok 100, op [[kotti]] bij 716,617 en op [[morden|Morden Classic]] bij 4,729,274.

De aankondiging: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
