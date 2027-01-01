---
summary: De eerste van twee geplande PQAI-forks op ETC. Ze voegt EIP-7702 en een op nul vastgezette base fee toe. Voor Mordor wordt begin februari 2027 beoogd en voor het mainnet Q1 2027.
caption: Accounts kunnen code uitvoeren, en de base fee is nul.
translation: machine
---

Wasp is de eerste van de twee forks in het PQAI-plan, dat accounts op Ethereum Classic voorbereidt op de dag dat een kwantumcomputer de huidige handtekeningen kan breken. [[ecip-1132|ECIP-1132]], van [[cody-burns]], [[diego-ll]] en [[istora-mandiri]], specificeert haar. Het is een Draft, en de blokken voor Mordor en het mainnet zijn TBD.

De fork neemt vijf EIP's over uit de upgrades [[london]], [[cancun]] en [[prague]] van Ethereum:

- EIP-7702 laat een bestaand adres contractcode uitvoeren. Een account kan dit later gebruiken om over te stappen op post-kwantumhandtekeningen en zijn adres te behouden.
- EIP-1559 brengt het nieuwere transactieformaat. [[ecip-1131|ECIP-1131]] zet de base fee vast op nul, zodat er niets wordt verbrand en miners de hele vergoeding ontvangen.
- EIP-1153 voegt transient storage toe.
- EIP-5656 voegt de opcode `MCOPY` toe.
- EIP-6780 beperkt `SELFDESTRUCT` tot contracten die in dezelfde transactie zijn aangemaakt.

Sinds 2026-12-20 draait Wasp op een openbaar devnet met [[core-geth]], [[geth-classic]], [[nethermind-etc-plugin]] en [[retc]]. In [[community-call-65]] spraken de maintainers van de clients af te mikken op een activering op Mordor begin februari 2027. Het doel voor het mainnet is Q1 2027. Elke node heeft vóór de fork een nieuwe release nodig, en de [PQAI-pagina](/pqai/) volgt hoe ver elke client is. [[stinger]] is de tweede fork.
