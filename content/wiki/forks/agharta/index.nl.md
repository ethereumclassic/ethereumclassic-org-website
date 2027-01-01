---
summary: De ETC-upgrade van 2020-01-12 bij blok 9,573,000 die de opcodes CREATE2, EXTCODEHASH en bitwise shifts uit Constantinople toevoegde, zonder de SSTORE-wijziging uit EIP-1283.
caption: De wijzigingen uit Constantinople, met CREATE2.
translation: machine
---

Agharta bracht de EVM-opcodes uit de Ethereum-upgrade Constantinople naar Ethereum Classic. De upgrade werd actief bij blok 9,573,000 op 2020-01-12, zoals vastgelegd in [[ecip-1056]] door meowsbits en Wei Tang.

Ze zette drie EIP's aan. EIP-145 voegt bitwise shift-instructies toe, EIP-1014 voegt de opcode `CREATE2` toe en EIP-1052 voegt `EXTCODEHASH` toe. Ze nam ook de Petersburg-wijziging van Ethereum over, die de net gas metering voor `SSTORE` uit EIP-1283 schrapte nadat er een reentrancy-probleem was gevonden.

De testnets gingen voor. [[morden|Morden Classic]] stapte over bij blok 5,000,381 op 2019-11-13, Mordor bij 301,243 op 2019-11-20 en Kotti bij 1,705,549 op 2019-12-11.

De aankondiging: [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
