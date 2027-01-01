---
title: Stinger
summary: Drugi od dva planirana PQAI forka na ETC-u. Dodaje frame transakcije, koje računu omogućuju korištenje postkvantnih potpisa. Cilj je drugo tromjesečje 2027.
aliases: [PQAI Fork 2]
caption: Računi mogu prijeći na postkvantne potpise.
translation: machine
---

Stinger je drugi fork u planu PQAI i slijedi nakon forka [[wasp]]. Određuje ga [[ecip-1133|ECIP-1133]], čiji su autori [[cody-burns]], [[diego-ll]] i [[istora-mandiri]]. Riječ je o prijedlogu u statusu Draft za koji autori očekuju da će se mijenjati, a blokovi za Mordor i mainnet još nisu određeni (TBD).

Glavni mu je dio EIP-8141, frame transakcije, koje Ethereum planira za svoju nadogradnju [[hegota]]. Frame transakciju odobrava vlastiti kod računa ili verifikator u protokolu, a jedan od dvaju verifikatora je leanSPHINCS, postkvantna shema potpisa. EIP-7851 omogućuje računu da trajno isključi svoj stari ECDSA ključ. Prelazak je odluka svakog računa zasebno, a postojeći račun može zadržati svoju adresu.

Ostalih deset EIP-ova čine oni o kojima ovise frame transakcije, većinom iz Ethereumove nadogradnje Amsterdam (pogledajte [[glamsterdam]]). Cijena gasa za stvaranje stanja još je otvorena, jer Ethereumove vrijednosti ne odgovaraju ETC-ovu ograničenju gasa po bloku od oko 8 milijuna.

Cilj za Stinger je drugo tromjesečje 2027., a ne može se aktivirati prije Waspa. ECIP-1133 ga također ne pušta na Mordor dok Ethereum ne utvrdi verziju EIP-8141 koju će aktivirati.
